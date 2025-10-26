<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand" href="#">🛒 MyShop</a>
        <div class="navbar-nav ms-auto">
          <button class="btn btn-outline-light position-relative" @click="toggleCart">
            Savat
            <span v-if="cart.length > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {{ cart.length }}
            </span>
          </button>
        </div>
      </div>
    </nav>

    <main class="container mt-4">
      <h1>Online Do'konimizga Xush Kelibsiz!</h1>
      <p>Eng yaxshi mahsulotlar faqat bizda</p>
      
      <div class="row">
        <div class="col-md-4 mb-4" v-for="product in products" :key="product.id">
          <div class="card h-100">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text flex-grow-1">{{ product.description }}</p>
              <p class="text-success fw-bold">{{ formatPrice(product.price) }} so'm</p>
              <button class="btn btn-primary mt-auto" @click="addToCart(product)">
                🛒 Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Savat Modal -->
    <div v-if="showCart" class="modal show d-block" style="background: rgba(0,0,0,0.5)">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">🛒 Mening Savatim</h5>
            <button type="button" class="btn-close" @click="closeCart"></button>
          </div>
          <div class="modal-body">
            <div v-if="cart.length === 0" class="text-center py-4">
              <p class="fs-4">😔 Savat bo'sh</p>
              <p>Mahsulotlarni savatga qo'shing!</p>
            </div>
            <div v-else>
              <div v-for="(item, index) in cart" :key="index" class="cart-item d-flex justify-content-between align-items-center mb-3 p-3 border rounded">
                <div class="flex-grow-1">
                  <h6 class="mb-1">{{ item.name }}</h6>
                  <small class="text-muted">{{ item.description }}</small>
                </div>
                <div class="text-end">
                  <div class="fw-bold text-success">{{ formatPrice(item.price) }} so'm</div>
                  <button class="btn btn-sm btn-outline-danger mt-1" @click="removeFromCart(index)">
                    ❌ O'chirish
                  </button>
                </div>
              </div>
              
              <hr>
              <div class="d-flex justify-content-between align-items-center">
                <h5>Jami:</h5>
                <h4 class="text-success">{{ formatPrice(cartTotal) }} so'm</h4>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" @click="closeCart">Yopish</button>
            <button v-if="cart.length > 0" class="btn btn-primary" @click="checkout">
              💳 Buyurtma berish
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      products: [],
      cart: [],
      showCart: false
    }
  },
  computed: {
    cartTotal() {
      return this.cart.reduce((total, item) => total + item.price, 0);
    }
  },
  async mounted() {
    await this.loadProducts();
  },
  methods: {
    async loadProducts() {
      try {
        const response = await fetch('http://localhost:5187/api/products');
        this.products = await response.json();
        console.log('✅ Backend dan mahsulotlar olindi!');
      } catch (error) {
        console.log('❌ Backend ulanmadi, test maʼlumotlar ishlatiladi');
        this.products = [
          { id: 1, name: "iPhone 14", price: 8000000, description: "Yangi avlod smartphone" },
          { id: 2, name: "Samsung TV", price: 5000000, description: "55 dyuymli Smart TV" },
          { id: 3, name: "Laptop", price: 7000000, description: "Ish va o'yinlar uchun" }
        ];
      }
    },
    formatPrice(price) {
      return new Intl.NumberFormat('uz-UZ').format(price);
    },
    addToCart(product) {
      this.cart.push(product);
      console.log('🛒 Savatga qoʻshildi:', product.name);
    },
    removeFromCart(index) {
      this.cart.splice(index, 1);
    },
    toggleCart() {
      this.showCart = !this.showCart;
    },
    closeCart() {
      this.showCart = false;
    },
    checkout() {
      alert('✅ Buyurtma berildi! Jami: ' + this.formatPrice(this.cartTotal) + ' soʻm');
      this.cart = [];
      this.showCart = false;
    }
  }
}
</script>

<style>
@import 'bootstrap/dist/css/bootstrap.css';
@import 'bootstrap-icons/font/bootstrap-icons.css';

.card {
  transition: transform 0.2s;
  cursor: pointer;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.cart-item {
  transition: background-color 0.2s;
}
.cart-item:hover {
  background-color: #f8f9fa;
}
</style>
