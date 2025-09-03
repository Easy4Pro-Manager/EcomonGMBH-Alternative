<template>
  <div class="logo-animation-container">
    <div class="logo-text">
      <span class="letter wave-e">E</span>
      <span class="letter wave-c">c</span>
      <span class="letter wave-o">o</span>
      <span class="letter wave-m">m</span>
      <span class="letter wave-o2">o</span>
      <span class="letter wave-n">n</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AnimatedLogo',
}
</script>

<style scoped>
.logo-animation-container {
  background-color: #1d165c;
  border-radius: 8px;
  width: fit-content;
  display: flex;
  align-items: center;
}

.logo-text {
  display: flex;
  flex-direction: row;
  align-items: center;
  font-weight: 420;
}

.letter,
.number,
.pro {
  color: #40e0d0;
  font-size: 4rem;
}

@keyframes fadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes wave {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-3px);
  }
  100% {
    transform: translateY(0px);
  }
}

.wave-e {
  animation: wave 2s infinite;
  animation-delay: 0.1s;
}

.wave-c {
  animation: wave 2s infinite;
  animation-delay: 0.3s;
}

.wave-o {
  animation: wave 2s infinite;
  animation-delay: 0.5s;
}

.wave-m {
  animation: wave 2s infinite;
  animation-delay: 0.7s;
}

.wave-o2 {
  animation: wave 2s infinite;
  animation-delay: 0.9s;
}

.wave-n {
  animation: wave 2s infinite;
  animation-delay: 1.1s;
}

@media (max-width: 768px) {
  .letter,
  .number {
    font-size: 2.2rem;
  }

  .logo-animation-container {
    margin-right: 50%;
  }
}
</style>
