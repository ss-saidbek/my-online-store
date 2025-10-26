const fetch = require('node-fetch');

async function testBackend() {
  try {
    const response = await fetch('http://localhost:5187/api/products');
    const products = await response.json();
    console.log('✅ Backend ishlayapti!', products.length + ' ta mahsulot');
  } catch (error) {
    console.log('❌ Backend ulanmadi');
  }
}

testBackend();
