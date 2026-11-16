<script setup lang="ts">
import { $t } from '@/locales';

defineOptions({
  name: 'GlobalLogo'
});

interface Props {
  /** Whether to show the title */
  showTitle?: boolean;
}

withDefaults(defineProps<Props>(), {
  showTitle: true
});
</script>

<template>
  <RouterLink to="/" class="footstat-brand nowrap-hidden">
    <span class="footstat-brand-mark"><SvgIcon icon="mdi:soccer" /></span>
    <span v-show="showTitle" class="footstat-brand-name">{{ $t('system.title') }}</span>
  </RouterLink>
</template>

<style scoped>
.footstat-brand {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 9px;
  overflow: hidden;
  text-decoration: none;
}

.footstat-brand-mark {
  display: grid;
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  box-shadow:
    0 8px 18px -10px rgb(79 70 229 / 80%),
    inset 0 1px 0 rgb(255 255 255 / 25%);
  color: #fff;
  font-size: 19px;
}

.footstat-brand-name {
  overflow: hidden;
  color: #0f172a;
  font-size: 14px;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
