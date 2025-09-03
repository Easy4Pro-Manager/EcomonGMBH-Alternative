<template>
  <section>
    <div class="container">
      <h2 class="section-title">{{ content.title }}</h2>
      <div class="faq-grid">
        <div v-for="(item, index) in content.items" :key="index" class="faq-item">
          <button
            class="faq-question"
            @click="activeIndex = activeIndex === index ? null : index"
            :aria-expanded="activeIndex === index"
          >
            <span>{{ item.question }}</span>
            <q-icon :name="activeIndex === index ? 'remove' : 'add'" />
          </button>
          <transition name="slide">
            <div v-show="activeIndex === index" class="faq-answer">
              <div v-html="item.answer"></div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    content: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      activeIndex: null,
    }
  },
}
</script>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  align-items: center; /* Center children horizontally */
}

.container {
  width: 85%; /* Container takes 85% of section width */
}

.section-title {
  color: #1a365d;
  text-align: center;
  margin: 0;
  margin-bottom: 2rem;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #3182ce, #63b3ed);
  border-radius: 2px;
}

.faq-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.faq-question {
  width: 100%;
  padding: 1.25rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.faq-question:hover {
  background-color: #ebf8ff;
}

.faq-question i {
  color: #3182ce;
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.faq-question[aria-expanded='true'] i {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 1rem;
  color: #4a5568;
  line-height: 1.7;
}

.slide-enter-active,
.slide-leave-active {
  transition:
    max-height 0.4s ease,
    opacity 0.4s ease,
    transform 0.4s ease;
  max-height: 500px;
  opacity: 1;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 768px) {
  .container {
    width: 95%;
  }
  .section-title {
    font-size: 1.8rem;
  }

  .faq-question {
    font-size: 1rem;
    padding: 1rem;
  }
}
</style>
