<template>
  <section class="admin-section">
    <AdminLogin v-if="!isAuthenticated" @login-success="onLoginSuccess" />
    <div v-else class="admin-panel">
      <div class="panel-header">
        <h1 class="panel-title">Admin Dashboard</h1>
        <p class="panel-subtitle">Manage your content and communications</p>
      </div>

      <div class="tab-navigation">
        <button
          v-for="tabItem in tabs"
          :key="tabItem.name"
          @click="activeTab = tabItem.name"
          :class="['tab-btn', { active: activeTab === tabItem.name }]"
        >
          <component :is="tabItem.icon" class="tab-icon" />
          <span>{{ tabItem.label }}</span>
        </button>
      </div>

      <div class="content-area">
        <keep-alive>
          <component :is="activeTabComponent" />
        </keep-alive>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, shallowRef, computed, onMounted } from 'vue'
import AdminLogin from '@/components/admin/AdminLogin.vue'
import NewsletterManager from '@/components/admin/NewsletterManager.vue'
import IconNewsletter from '@/components/admin/icons/IconNewsletter.vue'

const isAuthenticated = ref(false)
const activeTab = ref('newsletter')

const tabs = shallowRef([
  { name: 'newsletter', label: 'Newsletter', component: NewsletterManager, icon: IconNewsletter },
])

const activeTabComponent = computed(() => {
  return tabs.value.find((tab) => tab.name === activeTab.value)?.component
})

const onLoginSuccess = () => {
  isAuthenticated.value = true
  sessionStorage.setItem('adminAuthenticated', 'true')
}

onMounted(() => {
  if (
    sessionStorage.getItem('adminAuthenticated') === 'true' &&
    sessionStorage.getItem('authToken')
  ) {
    isAuthenticated.value = true
  }
})
</script>

<style scoped>
.admin-section {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: 2rem 1rem;
}
.admin-panel {
  max-width: 1200px;
  margin: 0 auto;
}
.panel-header {
  text-align: center;
  margin-bottom: 3rem;
}
.panel-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}
.panel-subtitle {
  color: #64748b;
  font-size: 1.125rem;
  margin: 0;
}
.tab-navigation {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  background: white;
  padding: 0.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);
}
.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  background: transparent;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  color: #64748b;
  flex: 1;
  justify-content: center;
}
.tab-btn:hover {
  background: #f1f5f9;
  color: #374151;
}
.tab-btn.active {
  background: #3b82f6;
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
}
.tab-icon {
  width: 16px;
  height: 16px;
}
.content-area {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);
  overflow: hidden;
}
@media (max-width: 768px) {
  .admin-section {
    padding: 1rem;
  }
  .panel-title {
    font-size: 2rem;
  }
  .tab-navigation {
    flex-direction: column;
  }
  .tab-btn {
    justify-content: flex-start;
  }
}
</style>
