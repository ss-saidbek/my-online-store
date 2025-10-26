<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand" href="#">🛒 MyShop</a>
        <div class="navbar-nav ms-auto">
          <a class="nav-link" href="#">🏠 Bosh sahifa</a>
          <a class="nav-link" href="#">🛍️ Mahsulotlar</a>
          <a class="nav-link" href="#">📞 Aloqa</a>
        </div>
      </div>
    </nav>

    <main class="container mt-4">
      <h1>Online Do'konimizga Xush Kelibsiz!</h1>
      <p>Eng yaxshi mahsulotlar faqat bizda</p>
      
      <div class="row">
        <div class="col-md-4 mb-4" v-for="product in products" :key="product.id">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text">{{ product.description }}</p>
              <p class="text-success fw-bold">{{ formatPrice(product.price) }} so'm</p>
              <button class="btn btn-primary" @click="addToCart(product)">
                Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      products: [
        {
          id: 1,
          name: "iPhone 14",
          description: "Yangi avlod smartphone",
          price: 8000000
        },
        {
          id: 2, 
          name: "Samsung TV",
          description: "55 dyuymli Smart TV",
          price: 5000000
        },
        {
          id: 3,
          name: "Laptop",
          description: "Ish va o'yinlar uchun",
          price: 7000000
        }
      ]
    }
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('uz-UZ').format(price);
    },
    addToCart(product) {
      alert(product.name + ' savatga qo\'shildi!');
    }
  }
}
</script>

<style>
@import 'bootstrap/dist/css/bootstrap.css';
@import 'bootstrap-icons/font/bootstrap-icons.css';

.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
