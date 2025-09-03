<template>
  <q-page class="page-section">
    <div class="not-found-container">
      <div class="not-found-content">
        <!-- Animated 404 Number -->
        <div class="error-number">
          <span class="number-4 animate-bounce">4</span>
          <span class="number-0 animate-pulse">0</span>
          <span class="number-4 animate-bounce">4</span>
        </div>

        <!-- Main Error Message -->
        <div class="error-message">
          <h1 class="error-title">{{ $t('notFound.title', 'Page Not Found') }}</h1>
          <p class="error-description">
            {{
              $t(
                'notFound.description',
                'The page you are looking for might have been moved, deleted, or does not exist.',
              )
            }}
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <q-btn
            :to="getLocalizedPath('')"
            color="primary"
            size="lg"
            class="home-button"
            :label="$t('notFound.goHome', 'Go Home')"
            icon="home"
            no-caps
            unelevated
          />
        </div>

        <!-- Helpful Links -->
        <div class="helpful-links">
          <p class="links-title">{{ $t('notFound.helpfulLinks', 'You might be looking for:') }}</p>
          <div class="links-grid">
            <q-btn
              :to="getLocalizedPath('/fiesda')"
              flat
              class="helpful-link"
              :label="$t('topBar.fiesda', 'FIESDA')"
              icon="analytics"
              no-caps
            />
            <q-btn
              :to="getLocalizedPath('/ecomon')"
              flat
              class="helpful-link"
              :label="$t('topBar.ecomon', 'ECOMON')"
              icon="eco"
              no-caps
            />
            <q-btn
              :to="getLocalizedPath('/contact')"
              flat
              class="helpful-link"
              :label="$t('topBar.contactUs', 'Contact Us')"
              icon="contact_mail"
              no-caps
            />
          </div>
        </div>

        <!-- Decorative Elements -->
        <div class="decorative-elements">
          <div class="floating-shape shape-1"></div>
          <div class="floating-shape shape-2"></div>
          <div class="floating-shape shape-3"></div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { getLocalizedPath } from 'src/utils/navigationUtils'
</script>

<style scoped>
.page-section {
  min-height: 100vh;
  background: linear-gradient(135deg, #1d165c 0%, #2a1b7a 50%, #1d165c 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.not-found-container {
  width: 100%;
  max-width: 800px;
  padding: 2rem;
  text-align: center;
  position: relative;
  z-index: 2;
}

.not-found-content {
  animation: fadeInUp 0.8s ease-out;
}

.error-number {
  font-size: clamp(8rem, 20vw, 16rem);
  font-weight: 900;
  line-height: 1;
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.number-4,
.number-0 {
  background: linear-gradient(135deg, #007bff, #00d4ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(0, 123, 255, 0.3);
}

.animate-bounce {
  animation: bounce 2s infinite;
}

.animate-pulse {
  animation: pulse 2s infinite;
}

.error-message {
  margin-bottom: 3rem;
}

.error-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.error-description {
  font-size: clamp(1.1rem, 2.5vw, 1.3rem);
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.home-button {
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  border-radius: 12px;
  padding: 12px 24px;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3);
}

.home-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);
}

/* Helpful Links */
.helpful-links {
  margin-bottom: 2rem;
}

.links-title {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.links-grid {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.helpful-link {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1rem;
  transition: all 0.3s ease;
  border-radius: 8px;
  padding: 8px 16px;
}

.helpful-link:hover {
  color: #007bff;
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

.decorative-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0, 123, 255, 0.1), rgba(0, 212, 255, 0.05));
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 120px;
  height: 120px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 80px;
  height: 80px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 150px;
  height: 150px;
  bottom: 10%;
  left: 15%;
  animation-delay: 4s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

@media (max-width: 768px) {
  .not-found-container {
    padding: 1rem;
  }

  .error-number {
    font-size: clamp(6rem, 15vw, 10rem);
    margin-bottom: 1.5rem;
  }

  .error-message {
    margin-bottom: 2rem;
  }

  .action-buttons {
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 2rem;
  }

  .home-button {
    width: 100%;
    max-width: 300px;
  }

  .links-grid {
    flex-direction: column;
    align-items: center;
  }

  .helpful-link {
    width: 100%;
    max-width: 250px;
  }

  .floating-shape {
    display: none;
  }
}

@media (max-width: 480px) {
  .error-number {
    font-size: clamp(4rem, 12vw, 8rem);
  }

  .error-title {
    font-size: clamp(1.5rem, 4vw, 2rem);
  }

  .error-description {
    font-size: 1rem;
  }
}
</style>
