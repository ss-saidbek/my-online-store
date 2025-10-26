import fetch from 'node-fetch';

async function testBackend() {
  try {
    console.log('🔍 Backend ni tekshiramiz...');
    const response = await fetch('http://localhost:5187/api/products');
    
    if (!response.ok) {
      throw new Error(`HTTP xato: ${response.status}`);
    }
    
    const products = await response.json();
    console.log('✅ BACKEND ISHLAYAPTI!');
    console.log(`📦 ${products.length} ta mahsulot mavjud:`);
    
    products.forEach(product => {
      console.log(`   - ${product.name}: ${new Intl.NumberFormat('uz-UZ').format(product.price)} so'm`);
    });
    
  } catch (error) {
    console.log('❌ BACKEND ULANMADI:', error.message);
    console.log('📝 Backend terminalida "dotnet run" bajarilganligini tekshiring');
  }
}

testBackend();
