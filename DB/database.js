const { Sequelize } = require('sequelize');
require('dotenv').config();

// 1. MySQL XAMPP connection
const mysqlSequelize = new Sequelize(
  process.env.DB_NAME || 'test',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
      connectTimeout: 2000 
    }
  }
);

// 2. local connection
const sqliteSequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './local_database.sqlite',
  logging: false,
  dialectOptions: {
    exec: 'PRAGMA foreign_keys = OFF;'
  }
});

let isMysqlActive = false;

// 🧠 duration Async Function
async function syncDataHourly() {
  try {
    await mysqlSequelize.authenticate();
    console.log('🔄 [Hourly Sync] Starting full migration & sync...');

    // 1. إيقاف القيود مؤقتاً وبشكل كامل
    await sqliteSequelize.query('PRAGMA foreign_keys = OFF;');

    const modelNames = Object.keys(mysqlSequelize.models);

    // 2. المرحلة الأولى: التأكد من وجود كل الجداول (Migration)
    for (const modelName of modelNames) {
      await sqliteSequelize.models[modelName].sync({ force: false, alter: true });
    }

    // 3. المرحلة الثانية: نقل البيانات (Data Alignment)
    for (const modelName of modelNames) {
      const mysqlModel = mysqlSequelize.models[modelName];
      const sqliteModel = sqliteSequelize.models[modelName];

      const mysqlRecords = await mysqlModel.findAll({ raw: true }).catch(() => []);

      if (mysqlRecords && mysqlRecords.length > 0) {
        try {
          // مسح البيانات القديمة لضمان عدم وجود تضارب (خاصة للـ Likes والـ Relations)
          await sqliteModel.destroy({ truncate: true, logging: false });
          
          // إدراج البيانات دفعة واحدة بدون تحديث مشروط
          await sqliteModel.bulkCreate(mysqlRecords, { 
            logging: false,
            // تجاهل القيود أثناء الإدراج لضمان السرعة
            ignoreDuplicates: true 
          });
          console.log(`✅ [Sync] Migrated ${mysqlRecords.length} records for ${modelName}`);
        } catch (err) {
          console.log(`⚠️ [Sync] Failed for ${modelName}: ${err.message}`);
        }
      }
    }

    // 4. إعادة تفعيل القيود
    await sqliteSequelize.query('PRAGMA foreign_keys = ON;');
    console.log('✨ [Hourly Sync] Synchronization completed successfully.');
  } catch (error) {
    console.log('🟨 [Hourly Sync] MySQL is offline or Sync failed:', error.message);
  }
}


// Controller Object
const dbManager = new Proxy(mysqlSequelize, {
  get(target, prop) {
    
    if (prop === 'sync') {
      return async function (options) {
        try {
          await mysqlSequelize.authenticate();
          await mysqlSequelize.sync(options);
          isMysqlActive = true;
          console.log('🟩 MySQL (XAMPP) is active. Mirroring Mode ON.');
        } catch (error) {
          isMysqlActive = false;
          console.log('🟨 MySQL (XAMPP) Offline. Fallback to SQLite Mode.');
        }

        // 2. prepare Async
        try {
          await sqliteSequelize.sync(options);
          console.log('✅ SQLite Database Synced & Ready.');
        } catch (error) {
          console.error('❌ SQLite Sync Error:', error);
        }

        // 🔥 when launch ,, async now not after period
        console.log('🔄 [Initial Sync] Starting data alignment between databases...');
        await syncDataHourly(); 

        // 3. Duration period for Async
        setInterval(syncDataHourly, 60 * 60 * 1000);
        
        return Promise.resolve();
      };
    }

    if (prop === 'transaction') {
      return async function (...args) {
        if (isMysqlActive) {
          try {
            const mysqlTx = await mysqlSequelize.transaction(...args);
            return new Proxy(mysqlTx, {
              get(txTarget, txProp) {
                if (txProp === 'commit') return async () => await mysqlTx.commit();
                if (txProp === 'rollback') return async () => await mysqlTx.rollback();
                return txTarget[txProp];
              }
            });
          } catch (err) {
            isMysqlActive = false;
            return await sqliteSequelize.transaction(...args);
          }
        }
        return await sqliteSequelize.transaction(...args);
      };
    }

    if (prop === 'define') {
      return function (modelName, attributes, options) {
        const mysqlModel = mysqlSequelize.define(modelName, attributes, options);
        const sqliteModel = sqliteSequelize.define(modelName, attributes, options);

        return new Proxy(mysqlModel, {
          get(modelTarget, modelProp) {
            
            if (['hasMany', 'belongsTo', 'hasOne', 'belongsToMany'].includes(modelProp)) {
              return function (targetWrappedModel, assocOptions = {}) {
                const targetName = targetWrappedModel.name;
                const mysqlTarget = mysqlSequelize.models[targetName];
                const sqliteTarget = sqliteSequelize.models[targetName];

                let mysqlOpts = { ...assocOptions };
                let sqliteOpts = { ...assocOptions };
                
                if (assocOptions.through) {
                  const throughName = typeof assocOptions.through === 'string' 
                    ? assocOptions.through 
                    : (assocOptions.through.model ? assocOptions.through.model.name : assocOptions.through.name);
                  
                  if (throughName) {
                    mysqlOpts.through = mysqlSequelize.models[throughName] || throughName;
                    sqliteOpts.through = sqliteSequelize.models[throughName] || throughName;
                  }
                }

                if (mysqlModel[modelProp] && mysqlTarget) mysqlModel[modelProp](mysqlTarget, mysqlOpts);
                if (sqliteModel[modelProp] && sqliteTarget) sqliteModel[modelProp](sqliteTarget, sqliteOpts);
                return true;
              };
            }
            
            // 📝 Create and Upsert proccessing between 2 DBs
            if (['create', 'update', 'destroy', 'upsert', 'bulkCreate', 'save', 'increment', 'decrement'].includes(modelProp)) {
              return async function (...args) {
                let opOptions = args[1] || {};
                
                if (isMysqlActive) {
                  try {
                    const res = await mysqlModel[modelProp](args[0], opOptions);
                    const sqliteOpts = { ...opOptions };
                    delete sqliteOpts.transaction; 
                    await sqliteModel[modelProp](args[0], sqliteOpts).catch(() => {});
                    return res;
                  } catch (err) {
                    isMysqlActive = false;
                    console.log(`⚠️ Switch to SQLite during: ${modelProp}`);
                    if (opOptions.transaction) delete opOptions.transaction; 
                    return await sqliteModel[modelProp](args[0], opOptions);
                  }
                }
                return await sqliteModel[modelProp](args[0], opOptions);
              };
            }

            // 🔍 Read Proccessing
            if (typeof modelProp === 'string' && (modelProp.startsWith('find') || modelProp === 'count')) {
              return async function (...args) {
                const activeSequelize = isMysqlActive ? mysqlSequelize : sqliteSequelize;
                const activeModel = isMysqlActive ? mysqlModel : sqliteModel;

                if (args[0] && args[0].include) {
                  const fixInclude = (inc) => {
                    if (Array.isArray(inc)) return inc.map(fixInclude);
                    if (inc) {
                      if (inc.name && activeSequelize.models[inc.name]) return activeSequelize.models[inc.name];
                      if (inc.model && inc.model.name && activeSequelize.models[inc.model.name]) {
                        return { ...inc, model: activeSequelize.models[inc.model.name] };
                      }
                    }
                    return inc;
                  };
                  args[0].include = fixInclude(args[0].include);
                }

                try {
                  return await activeModel[modelProp](...args);
                } catch (err) {
                  if (isMysqlActive) {
                    isMysqlActive = false;
                    console.log('⚠️ Switch to SQLite due to error in read operation.');
                    if (args[0] && args[0].include) {
                      const fixToSqlite = (inc) => {
                        if (Array.isArray(inc)) return inc.map(fixToSqlite);
                        if (inc && inc.name && sqliteSequelize.models[inc.name]) return sqliteSequelize.models[inc.name];
                        if (inc && inc.model && inc.model.name && sqliteSequelize.models[inc.model.name]) {
                          return { ...inc, model: sqliteSequelize.models[inc.model.name] };
                        }
                        return inc;
                      };
                      args[0].include = fixToSqlite(args[0].include);
                    }
                    return await sqliteModel[modelProp](...args);
                  }
                  throw err;
                }
              };
            }

            const value = modelTarget[modelProp];
            if (typeof value === 'function') {
              return value.bind(modelTarget);
            }
            return value;
          }
        });
      };
    }

    const baseValue = isMysqlActive ? mysqlSequelize[prop] : sqliteSequelize[prop];
    if (typeof baseValue === 'function') {
      return baseValue.bind(isMysqlActive ? mysqlSequelize : sqliteSequelize);
    }
    return baseValue;
  }

  
});

module.exports = dbManager;