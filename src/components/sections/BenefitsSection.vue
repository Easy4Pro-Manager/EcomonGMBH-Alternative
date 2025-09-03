<template>
  <section>
    <div class="container">
      <div class="header-wrapper">
        <h2 class="section-title">{{ title }}</h2>
        <div class="header-decoration">
          <div class="decoration-dot left-dot"></div>
          <div class="decoration-line"></div>
          <div class="decoration-dot right-dot"></div>
        </div>
      </div>
      <ul class="benefits-list">
        <li
          v-for="(item, index) in listItems"
          :key="index"
          class="benefit-item"
          :style="{ '--delay': index * 0.1 + 's' }"
        >
          <div class="benefit-content" v-html="item"></div>
          <div class="item-decoration"></div>
          <div class="hover-underline"></div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: 'BenefitsSection',
  props: {
    title: {
      type: String,
      required: true,
    },
    listItems: {
      type: Array,
      required: true,
    },
  },
}
</script>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.container {
  display: flex;
  flex-direction: column;
  width: 85%;
  z-index: 2;
}

.header-wrapper {
  position: relative;
  margin-bottom: 3rem;
  text-align: center;
}

.section-title {
  color: transparent;
  background: linear-gradient(90deg, #3182ce, #63b3ed);
  -webkit-background-clip: text;
  background-clip: text;
}

.header-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
}

.decoration-line {
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, #3182ce, #63b3ed);
  border-radius: 4px;
  transition: width 0.4s ease;
}

.decoration-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3182ce;
  position: absolute;
  transition: all 0.4s ease;
}

.left-dot {
  left: calc(50% - 60px);
}

.right-dot {
  right: calc(50% - 60px);
}

.header-wrapper:hover .decoration-line {
  width: 120px;
}

.header-wrapper:hover .left-dot {
  left: calc(50% - 70px);
  background: #63b3ed;
}

.header-wrapper:hover .right-dot {
  right: calc(50% - 70px);
  background: #63b3ed;
}

.benefits-list {
  list-style: none;
  display: flex;
  padding-left: 0;
  flex-direction: column;
  justify-self: center;
  width: 100%;
}

.benefit-item {
  background: white;
  padding: 1.5rem 2rem;
  margin-bottom: 1rem;
  border-left: 4px solid #3182ce;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  border-radius: 0 8px 8px 0;
  display: flex;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: perspective(1000px) rotateX(-30deg) scale(0.9);
  animation: uniformFadeIn 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  animation-delay: var(--delay);
}

.item-decoration {
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 40px 40px 0;
  border-color: transparent #3182ce transparent transparent;
  opacity: 0.1;
  transition: all 0.3s ease;
}

.benefit-content {
  color: #2d3748;
  line-height: 1.7;
  font-size: 1rem;
  transition: color 0.3s ease;
}

.hover-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #3182ce, #63b3ed);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}

@keyframes uniformFadeIn {
  to {
    opacity: 1;
    transform: perspective(1000px) rotateX(0) scale(1);
  }
}

.benefit-item:hover .item-decoration {
  border-width: 0 50px 50px 0;
  opacity: 0.2;
}

.benefit-item:hover .benefit-content {
  color: #1a365d;
}

.benefit-item:hover .hover-underline {
  transform: scaleX(1);
  transform-origin: left;
}

@media (max-width: 768px) {
  .container {
    width: 95%;
  }

  .section-title {
    font-size: 1.8rem;
  }

  .benefit-item {
    padding: 1.25rem;
  }
}
</style>
