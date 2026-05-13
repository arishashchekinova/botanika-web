const { execSync } = require('child_process');

const scripts = [
  'clearDatabase.js', 
  'seedUsers.js',
  'seedCategories.js',
  'seedProducts.js',
  'seedProductCharacteristics.js',
  'seedOrders.js',
  'seedOrderItems.js'
];


async function runSeeds() {
  try {
    console.log('🔁 Запуск всех seed-скриптов...');
    for (const script of scripts) {
      console.log(`🚀 Запуск: ${script}`);
      execSync(`node scripts/${script}`, { stdio: 'inherit' });
    }
    console.log('✅ Все данные успешно загружены!');
  } catch (err) {
    console.error('❌ Ошибка при выполнении одного из скриптов:', err.message);
  }
}

runSeeds();
