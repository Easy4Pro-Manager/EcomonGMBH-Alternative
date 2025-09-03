<template>
  <div class="bg-grey-1 text-grey-9 page-footer-container">
    <NewsletterSignup />

    <div class="footer-links-content q-py-md">
      <div class="row justify-center items-center">
        <div class="col-12 text-center">
          <p class="footer-links-paragraph">
            <router-link class="footer-link" :to="getLocalizedPath('/imprint')">
              {{ $t('footer.imprint') }}
            </router-link>
            <router-link class="footer-link" :to="getLocalizedPath('/privacy-policy')">
              {{ $t('footer.privacyPolicy') }}
            </router-link>
          </p>
          <p class="copyright-text">{{ $t('footer.copyright') }}</p>
        </div>
      </div>
    </div>

    <div class="contact-us-fixed">
      <q-btn
        round
        color="primary"
        icon="mail"
        size="lg"
        class="contact-btn"
        :to="getLocalizedPath('/contact')"
        :aria-label="$t('footer.contactUs') || 'Contact Us'"
      >
        <q-tooltip anchor="top middle" self="bottom middle" :offset="[10, 10]">
          {{ $t('footer.contactUs') || 'Contact Us' }}
        </q-tooltip>
      </q-btn>
    </div>
  </div>
</template>

<script setup>
import NewsletterSignup from './sections/NewsletterSignup.vue'
import { getLocalizedPath } from 'src/utils/navigationUtils'
</script>

<style scoped>
.page-footer-container {
  border-top: 1px solid #e0e0e0;
}

.footer-links-content {
  background-color: #ffffff;
  padding-top: 20px;
  padding-bottom: 20px;
}

.footer-links-paragraph {
  justify-content: center;
  display: flex;
  font-size: 14px;
  margin-bottom: 8px;
  margin-top: 0;
}
.copyright-text {
  font-size: 13px;
  color: #6c757d;
  margin-top: 0;
  margin-bottom: 0;
}

.footer-link {
  color: #455a64;
  cursor: pointer;
  margin: 0 10px;
  text-decoration: none;
  transition: color 0.2s ease;
  font-weight: 500;
}

.footer-link:hover {
  color: var(--q-primary);
  text-decoration: underline;
}

.contact-us-fixed {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1050;
}

.contact-btn {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.contact-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

@media (width <= 768px) {
  .contact-us-fixed {
    bottom: 15px;
    right: 15px;
  }
  .contact-btn {
    size: md;
  }
  .footer-links-paragraph {
    font-size: 13px;
  }
  .copyright-text {
    font-size: 12px;
  }
}
</style>
