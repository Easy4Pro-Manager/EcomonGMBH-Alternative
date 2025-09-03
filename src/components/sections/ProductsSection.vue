<template>
  <section class="service-style-two">
    <div class="auto-container">
      <!-- Title and Description -->
      <div class="row text-center">
        <div class="sec-title light col-12">
          <h2>{{ content.title }}</h2>
        </div>
      </div>
      <!-- Single Product -->
      <div class="row justify-center">
        <div class="service-block-two col-md-6">
          <div class="text-layer">{{ content.label }}</div>
          <q-icon :name="content.icon" size="70px" class="gradient-icon" />
          <router-link
            :to="getLocalizedPath(content.product.title.toLowerCase())"
            class="title-link"
          >
            <h3>{{ content.product.title }}</h3>
          </router-link>
          <p>{{ content.product.description }}</p>
          <router-link :to="getLocalizedPath(content.product.title.toLowerCase())" class="link">
            <q-icon name="arrow_forward" class="inline-icon"></q-icon>{{ content.link }}
          </router-link>
        </div>
      </div>
      <figure class="image-layer">
        <img
          :src="handImageSrc"
          style="height: 400px"
          alt="Awesome Image"
          loading="lazy"
          fetchpriority="low"
        />
      </figure>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getLocalizedPath } from 'src/utils/navigationUtils'
import { useImageBundle } from '@/composables/useImageBundle.js'
const { getLazyImage } = useImageBundle()
const handImageSrc = ref('')
getLazyImage('hand_nobg.webp').then((src) => (handImageSrc.value = src))

defineProps({
  content: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
p {
  color: white;
}
.service-style-two {
  background-image: url('@/assets/patterns/product_pattern.webp');
  background-size: 120%;
  padding-top: 60px;
  position: relative;
  contain: layout;
}

.auto-container {
  align-items: center;
  display: flex;
  flex-direction: column;
  position: relative;
}

.sec-title {
  margin-top: -40px;
}

.sec-title p {
  color: #fff;
  font-size: 18px;
}

.sec-title h2 {
  color: #fff;
}

.sec-title .decor {
  height: 5px;
  margin: 20px auto 0;
  width: 50px;
}

.service-block-two {
  background: #040837;
  border: 1px solid #292d55;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  color: #fff;
  margin-bottom: 30px;
  max-width: 500px;
  padding: 30px 20px 15px;
  position: relative;
  text-align: center;
  width: 100%;
  content-visibility: auto;
  contain-intrinsic-size: 0 350px;
  transform: translateZ(0);
  transition: transform 0.2s ease;
}

.service-block-two:hover {
  transform: translateY(-5px) translateZ(0);
}

.service-block-two .text-layer {
  color: #040837;
  font-size: 80px;
  font-weight: 700;
  position: absolute;
  right: 0;
  text-shadow:
    -1px -1px 0 rgba(255, 255, 255, 0.05),
    1px -1px 0 rgba(255, 255, 255, 0.05),
    -1px 1px 0 rgba(255, 255, 255, 0.05),
    1px 1px 0 rgba(255, 255, 255, 0.05);
  top: 0;
}

.title-link {
  color: #fff;
  text-decoration: none;
  display: block;
}

.service-block-two h3 {
  margin-bottom: 15px;
}

.service-block-two p {
  margin-bottom: 20px;
  text-align: justify;
}

.service-block-two .link {
  border-top: 1px solid #292d55;
  color: #fff;
  cursor: pointer;
  display: block;
  font-family: Montserrat, sans-serif;
  margin-top: 20px;
  padding-top: 10px;
  text-decoration: none;
}

.image-layer {
  bottom: -50px;
  height: auto;
  max-width: 200px;
  position: absolute;
  right: 15%;
}

.gradient-icon {
  background: linear-gradient(-45deg, #00bb6e, #0156d5 100%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.inline-icon {
  color: #0f0;
  display: inline-block;
  margin: 0 5px 3px;
  vertical-align: middle;
}

@media (max-width: 1400px) {
  .image-layer {
    display: none;
  }
}
@media (max-width: 768px) {
  .image-layer {
    display: none;
  }

  .service-style-two {
    padding: 50px 20px;
  }
}

@media (max-height: 768px) {
  .image-layer {
    display: none;
  }
}
</style>
