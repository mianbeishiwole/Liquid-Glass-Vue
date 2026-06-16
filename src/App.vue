<template>
  <div class="demo">
    <div class="demo-bg">
      <div class="demo-bg__orb demo-bg__orb--1" />
      <div class="demo-bg__orb demo-bg__orb--2" />
      <div class="demo-bg__orb demo-bg__orb--3" />
      <div class="demo-bg__orb demo-bg__orb--4" />
    </div>

    <GlassAppBar title="Liquid Glass Vue">
      <template #leading>
        <GlassIconButton size="small" @click="showSidebar = !showSidebar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </GlassIconButton>
      </template>
      <template #trailing>
        <GlassIconButton size="small" @click="showDialog = true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </GlassIconButton>
      </template>
    </GlassAppBar>

    <div class="demo-layout">
      <Transition name="sidebar">
        <GlassSideBar v-if="showSidebar">
          <template #header>
            <div style="font-weight:700;font-size:16px;">Components</div>
          </template>
          <button
            v-for="s in sections"
            :key="s.id"
            :class="['glass-sidebar__item', { 'glass-sidebar__item--active': activeSection === s.id }]"
            @click="switchSection(s.id)"
          >
            <span class="glass-sidebar__item-icon">{{ s.icon }}</span>
            <span>{{ s.label }}</span>
          </button>
        </GlassSideBar>
      </Transition>

      <main class="demo-main glass-scroll">
        <!-- Containers -->
        <section v-if="activeSection === 'containers'" key="containers" class="demo-section">
          <h2 class="demo-section__title">Containers</h2>
          <p class="demo-section__desc">Foundation primitives for content layout.</p>

          <div class="demo-row">
            <GlassContainer :width="200" :height="100">
              <div style="text-align:center;">GlassContainer</div>
            </GlassContainer>
            <GlassContainer :width="200" :height="100" variant="dark">
              <div style="text-align:center;">Dark Variant</div>
            </GlassContainer>
          </div>

          <div class="demo-row">
            <GlassCard :padding="24" :border-radius="16" interactive @click="cardClicks++">
              <h3>GlassCard</h3>
              <p style="color:var(--glass-text-secondary);font-size:14px;margin-top:8px;">
                Clicked {{ cardClicks }} times
              </p>
            </GlassCard>
            <GlassCard :elevation="3" variant="dark">
              <h3>Elevated Card</h3>
              <p style="color:var(--glass-text-secondary);font-size:14px;margin-top:8px;">
                Higher shadow depth
              </p>
            </GlassCard>
          </div>

          <GlassPanel>
            <h3>GlassPanel</h3>
            <p style="color:var(--glass-text-secondary);font-size:14px;margin-top:8px;">
              Larger surface for major UI sections. Perfect for dashboards and content areas.
            </p>
          </GlassPanel>
        </section>

        <!-- Interactive -->
        <section v-if="activeSection === 'interactive'" key="interactive" class="demo-section">
          <h2 class="demo-section__title">Interactive</h2>
          <p class="demo-section__desc">User interaction components.</p>

          <div class="demo-row">
            <GlassButton @click="showDialog = true">Open Dialog</GlassButton>
            <GlassButton size="small">Small</GlassButton>
            <GlassButton size="large">Large</GlassButton>
            <GlassButton disabled>Disabled</GlassButton>
          </div>

          <div class="demo-row">
            <GlassIconButton @click="iconClicks++">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            </GlassIconButton>
            <GlassIconButton>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </GlassIconButton>
            <GlassIconButton>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            </GlassIconButton>
          </div>

          <div class="demo-row">
            <GlassChip :selected="chipSelected" @click="chipSelected = !chipSelected">
              Filter
            </GlassChip>
            <GlassChip>Design</GlassChip>
            <GlassChip>Code</GlassChip>
          </div>

          <div class="demo-row" style="align-items:center;">
            <span style="font-size:14px;">Toggle</span>
            <GlassSwitch v-model="switchVal" />
            <span style="font-size:14px;color:var(--glass-text-secondary);">{{ switchVal ? 'On' : 'Off' }}</span>
          </div>

          <div style="max-width:300px;">
            <div style="font-size:14px;margin-bottom:8px;">Volume: {{ sliderVal }}%</div>
            <GlassSlider v-model="sliderVal" />
          </div>

          <GlassSegmentedControl
            :segments="['Day', 'Week', 'Month']"
            :selected-index="segIndex"
            @segment-selected="segIndex = $event"
          />

          <div class="demo-row">
            <GlassPullDownButton>
              Options
              <template #menu>
                <GlassMenuItem>Edit</GlassMenuItem>
                <GlassMenuItem>Duplicate</GlassMenuItem>
                <GlassMenuItem destructive>Delete</GlassMenuItem>
              </template>
            </GlassPullDownButton>
          </div>

          <GlassButtonGroup>
            <GlassButton>Bold</GlassButton>
            <GlassButton>Italic</GlassButton>
            <GlassButton>Underline</GlassButton>
          </GlassButtonGroup>
        </section>

        <!-- Input -->
        <section v-if="activeSection === 'input'" key="input" class="demo-section">
          <h2 class="demo-section__title">Input</h2>
          <p class="demo-section__desc">Text input components.</p>

          <div class="demo-stack" style="max-width:400px;">
            <GlassFormField label="Name" hint="Enter your full name">
              <GlassTextField v-model="nameVal" placeholder="John Appleseed" />
            </GlassFormField>

            <GlassFormField label="Email">
              <GlassTextField v-model="emailVal" type="email" placeholder="john@example.com">
                <template #prefix>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </template>
              </GlassTextField>
            </GlassFormField>

            <GlassFormField label="Password">
              <GlassPasswordField v-model="pwdVal" placeholder="Enter password" />
            </GlassFormField>

            <GlassSearchBar v-model="searchVal" placeholder="Search anything..." />

            <GlassFormField label="Bio">
              <GlassTextArea v-model="bioVal" placeholder="Tell us about yourself..." :rows="3" />
            </GlassFormField>

            <GlassFormField label="Category">
              <GlassPicker v-model="pickerIndex" :items="pickerItems" />
            </GlassFormField>
          </div>
        </section>

        <!-- Overlays -->
        <section v-if="activeSection === 'overlays'" key="overlays" class="demo-section">
          <h2 class="demo-section__title">Overlays</h2>
          <p class="demo-section__desc">Modal and floating UI.</p>

          <div class="demo-row">
            <GlassButton @click="showDialog = true">Open Dialog</GlassButton>
            <GlassButton @click="showSheet = true">Open Sheet</GlassButton>
            <GlassButton @click="openMenu($event)">Open Menu</GlassButton>
          </div>
        </section>

        <!-- Surfaces -->
        <section v-if="activeSection === 'surfaces'" key="surfaces" class="demo-section">
          <h2 class="demo-section__title">Surfaces</h2>
          <p class="demo-section__desc">Navigation and app structure.</p>

          <div style="border-radius:12px;overflow:hidden;">
            <GlassTabBar
              v-model="tabIndex"
              :tabs="[
                { label: 'Home', icon: '🏠' },
                { label: 'Search', icon: '🔍' },
                { label: 'Profile', icon: '👤' },
              ]"
            />
          </div>

          <div style="margin-top:16px;">
            <GlassToolbar>
              <GlassIconButton size="small">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </GlassIconButton>
              <GlassIconButton size="small">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </GlassIconButton>
              <GlassIconButton size="small">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              </GlassIconButton>
              <div style="flex:1;" />
              <GlassChip selected>Export</GlassChip>
            </GlassToolbar>
          </div>

          <div style="margin-top:16px;border-radius:12px;overflow:hidden;position:relative;height:400px;">
            <GlassSideBar>
              <template #header>
                <div style="font-weight:700;">Navigation</div>
              </template>
              <button class="glass-sidebar__item glass-sidebar__item--active">
                <span class="glass-sidebar__item-icon">🏠</span>
                <span>Dashboard</span>
              </button>
              <button class="glass-sidebar__item">
                <span class="glass-sidebar__item-icon">📊</span>
                <span>Analytics</span>
              </button>
              <button class="glass-sidebar__item">
                <span class="glass-sidebar__item-icon">⚙️</span>
                <span>Settings</span>
              </button>
            </GlassSideBar>
          </div>
        </section>
      </main>
    </div>

    <GlassDialog v-model="showDialog" title="Confirm Action">
      <p>Are you sure you want to proceed? This action uses the Liquid Glass dialog component.</p>
      <template #actions>
        <GlassButton size="small" @click="showDialog = false">Cancel</GlassButton>
        <GlassButton size="small" @click="showDialog = false">Confirm</GlassButton>
      </template>
    </GlassDialog>

    <GlassSheet v-model="showSheet" title="Options">
      <div style="display:flex;flex-direction:column;gap:4px;">
        <GlassMenuItem>
          <template #icon>📋</template>
          Copy
        </GlassMenuItem>
        <GlassMenuItem>
          <template #icon>📤</template>
          Share
        </GlassMenuItem>
        <GlassMenuItem>
          <template #icon>⬇️</template>
          Download
        </GlassMenuItem>
        <GlassMenuItem destructive>
          <template #icon>🗑️</template>
          Delete
        </GlassMenuItem>
      </div>
    </GlassSheet>

    <GlassMenu v-model="showMenu" :anchor="menuAnchor">
      <GlassMenuItem>Edit</GlassMenuItem>
      <GlassMenuItem>Duplicate</GlassMenuItem>
      <GlassMenuItem>
        <template #trailing>⌘S</template>
        Save
      </GlassMenuItem>
      <GlassMenuItem destructive>Delete</GlassMenuItem>
    </GlassMenu>

    <GlassBottomBar>
      <div
        v-for="(tab, i) in [
          { icon: '🏠', label: 'Home' },
          { icon: '🔍', label: 'Search' },
          { icon: '👤', label: 'Profile' },
        ]"
        :key="i"
        :class="['glass-bottom-bar__item', { 'glass-bottom-bar__item--active': i === bottomIndex }]"
        @click="bottomIndex = i"
      >
        <span class="glass-bottom-bar__icon">{{ tab.icon }}</span>
        <span>{{ tab.label }}</span>
      </div>
    </GlassBottomBar>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import {
  GlassAppBar, GlassBottomBar, GlassTabBar, GlassSideBar, GlassToolbar,
  GlassContainer, GlassCard, GlassPanel,
  GlassButton, GlassIconButton, GlassChip, GlassSwitch, GlassSlider,
  GlassSegmentedControl, GlassPullDownButton, GlassButtonGroup,
  GlassTextField, GlassTextArea, GlassPasswordField, GlassSearchBar,
  GlassPicker, GlassFormField,
  GlassDialog, GlassSheet, GlassMenu, GlassMenuItem,
} from './liquid-glass.js'

const sections = [
  { id: 'containers', label: 'Containers', icon: '📦' },
  { id: 'interactive', label: 'Interactive', icon: '👆' },
  { id: 'input', label: 'Input', icon: '✏️' },
  { id: 'overlays', label: 'Overlays', icon: '💬' },
  { id: 'surfaces', label: 'Surfaces', icon: '🪟' },
]

const activeSection = ref('containers')
const showSidebar = ref(true)
const mainEl = ref(null)

function switchSection(id) {
  activeSection.value = id
  nextTick(() => {
    const main = document.querySelector('.demo-main')
    if (main) main.scrollTop = 0
  })
}

const cardClicks = ref(0)
const iconClicks = ref(0)
const chipSelected = ref(false)
const switchVal = ref(true)
const sliderVal = ref(50)
const segIndex = ref(0)

const nameVal = ref('')
const emailVal = ref('')
const pwdVal = ref('')
const searchVal = ref('')
const bioVal = ref('')
const pickerIndex = ref(0)
const pickerItems = ['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry']

const showDialog = ref(false)
const showSheet = ref(false)
const showMenu = ref(false)
const menuAnchor = ref({ x: 0, y: 0 })

const tabIndex = ref(0)
const bottomIndex = ref(0)

function openMenu(e) {
  menuAnchor.value = { x: e.clientX, y: e.clientY }
  showMenu.value = true
}
</script>

<style scoped>
.demo {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}
.demo-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: linear-gradient(135deg, #0a0820 0%, #1a1545 30%, #2d1b69 60%, #0f0c29 100%);
  animation: bg-shift 30s ease-in-out infinite alternate;
}
@keyframes bg-shift {
  0% { background: linear-gradient(135deg, #0a0820 0%, #1a1545 30%, #2d1b69 60%, #0f0c29 100%); }
  50% { background: linear-gradient(135deg, #0f0c29 0%, #1a1040 30%, #302b63 60%, #1a1545 100%); }
  100% { background: linear-gradient(135deg, #1a1545 0%, #0a0820 30%, #24243e 60%, #2d1b69 100%); }
}
.demo-bg__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.55;
  will-change: transform;
}
.demo-bg__orb--1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, #7c6cf0 0%, #5b4cc4 40%, transparent 70%);
  top: -150px; left: -120px;
  animation: orb-1 18s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
.demo-bg__orb--2 {
  width: 420px; height: 420px;
  background: radial-gradient(circle, #ff6b9d 0%, #c44569 40%, transparent 70%);
  top: 35%; right: -100px;
  animation: orb-2 22s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
.demo-bg__orb--3 {
  width: 380px; height: 380px;
  background: radial-gradient(circle, #00d2ff 0%, #3a7bd5 40%, transparent 70%);
  bottom: -80px; left: 25%;
  animation: orb-3 25s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
.demo-bg__orb--4 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, #43e97b 0%, #38c99a 40%, transparent 70%);
  top: 15%; left: 55%;
  animation: orb-4 20s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
@keyframes orb-1 {
  0% { transform: translate(0, 0) scale(1) rotate(0deg); }
  20% { transform: translate(80px, 40px) scale(1.08) rotate(15deg); }
  40% { transform: translate(30px, -60px) scale(0.95) rotate(-10deg); }
  60% { transform: translate(-40px, 30px) scale(1.05) rotate(8deg); }
  80% { transform: translate(60px, -20px) scale(0.98) rotate(-5deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}
@keyframes orb-2 {
  0% { transform: translate(0, 0) scale(1) rotate(0deg); }
  25% { transform: translate(-70px, -50px) scale(1.06) rotate(-12deg); }
  50% { transform: translate(-30px, 60px) scale(0.94) rotate(18deg); }
  75% { transform: translate(50px, 20px) scale(1.04) rotate(-8deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}
@keyframes orb-3 {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(60px, -70px) scale(1.1); }
  66% { transform: translate(-50px, 30px) scale(0.92); }
  100% { transform: translate(0, 0) scale(1); }
}
@keyframes orb-4 {
  0% { transform: translate(0, 0) scale(1) rotate(0deg); }
  30% { transform: translate(-60px, 50px) scale(1.07) rotate(20deg); }
  60% { transform: translate(40px, -40px) scale(0.93) rotate(-15deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}
.demo-layout {
  display: flex;
  min-height: calc(100vh - 56px);
}
.demo-main {
  flex: 1;
  padding: 24px;
  padding-bottom: 80px;
  overflow-y: auto;
  scroll-behavior: smooth;
}
.demo-section {
  max-width: 800px;
  margin: 0 auto;
  animation: section-enter 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@keyframes section-enter {
  from {
    opacity: 0;
    transform: translateY(24px);
    filter: blur(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}
.demo-section__title {
  font-size: 32px;
  font-weight: 800;
  margin: 0 0 8px;
  color: rgba(255,255,255,0.95);
  letter-spacing: -0.02em;
  animation: title-enter 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;
}
@keyframes title-enter {
  from {
    opacity: 0;
    transform: translateX(-20px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
    filter: blur(0);
  }
}
.demo-section__desc {
  font-size: 15px;
  color: rgba(255,255,255,0.45);
  margin: 0 0 28px;
  animation: desc-enter 0.6s ease 0.2s both;
}
@keyframes desc-enter {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}
.demo-row > * {
  animation: item-enter 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.demo-row > *:nth-child(1) { animation-delay: 0.15s; }
.demo-row > *:nth-child(2) { animation-delay: 0.22s; }
.demo-row > *:nth-child(3) { animation-delay: 0.29s; }
.demo-row > *:nth-child(4) { animation-delay: 0.36s; }
.demo-row > *:nth-child(5) { animation-delay: 0.43s; }
@keyframes item-enter {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.95);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-stack > * {
  animation: item-enter 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.demo-stack > *:nth-child(1) { animation-delay: 0.1s; }
.demo-stack > *:nth-child(2) { animation-delay: 0.17s; }
.demo-stack > *:nth-child(3) { animation-delay: 0.24s; }
.demo-stack > *:nth-child(4) { animation-delay: 0.31s; }
.demo-stack > *:nth-child(5) { animation-delay: 0.38s; }
.demo-stack > *:nth-child(6) { animation-delay: 0.45s; }
.demo-stack > *:nth-child(7) { animation-delay: 0.52s; }

.sidebar-enter-active {
  animation: sidebar-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.sidebar-leave-active {
  animation: sidebar-in 0.25s cubic-bezier(0.55, 0.06, 0.68, 0.19) reverse both;
}
@keyframes sidebar-in {
  from {
    opacity: 0;
    transform: translateX(-24px) scale(0.96);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
    filter: blur(0);
  }
}

.section-fade-enter-active {
  transition: opacity 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.35s ease;
}
.section-fade-leave-active {
  transition: opacity 0.18s cubic-bezier(0.55, 0.06, 0.68, 0.19), transform 0.18s cubic-bezier(0.55, 0.06, 0.68, 0.19), filter 0.18s ease;
}
.section-fade-enter-from {
  opacity: 0;
  transform: translateY(16px) scale(0.98);
  filter: blur(4px);
}
.section-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.99);
  filter: blur(2px);
}
</style>
