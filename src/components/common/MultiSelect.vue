<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { Check, ChevronDown, X } from "@lucide/vue";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxAnchor,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
  ComboboxViewport,
} from "@/components/ui/combobox";

export interface MultiSelectOption {
  label: string;
  value: string;
}

const props = withDefaults(defineProps<{
  options: MultiSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  clearLabel?: string;
  separator?: string;
  class?: HTMLAttributes["class"];
}>(), {
  placeholder: "请选择",
  searchPlaceholder: "搜索...",
  emptyText: "未找到选项",
  clearLabel: "清空选择",
  separator: "、",
});

const model = defineModel<string[]>({
  default: () => [],
});

const displayText = computed(() => {
  if (model.value.length === 0) {
    return props.placeholder;
  }
  const labels = props.options
    .filter(option => model.value.includes(option.value))
    .map(option => option.label);
  return labels.length > 0
    ? labels.join(props.separator)
    : model.value.join(props.separator);
});

async function clearSelection(event: MouseEvent) {
  const anchor = (event.currentTarget as HTMLElement).parentElement;
  model.value = [];
  await nextTick();
  anchor?.querySelector<HTMLElement>("button")?.focus();
}
</script>

<template>
  <Combobox
    v-model="model"
    multiple
  >
    <ComboboxAnchor :class="cn('relative w-full', props.class)">
      <ComboboxTrigger as-child>
        <Button
          variant="outline"
          class="multi-select-trigger"
        >
          <span
            class="truncate"
            :class="{ 'mr-9': model.length > 0 }"
          >
            {{ displayText }}
          </span>
          <ChevronDown class="size-4 shrink-0 opacity-60" />
        </Button>
      </ComboboxTrigger>
      <Button
        v-if="model.length > 0"
        type="button"
        size="icon-xs"
        variant="ghost"
        :aria-label="clearLabel"
        class="multi-select-clear"
        @click.stop="clearSelection"
      >
        <X class="size-3.5" />
      </Button>
    </ComboboxAnchor>
    <ComboboxList align="start">
      <ComboboxInput :placeholder="searchPlaceholder" />
      <ComboboxEmpty>{{ emptyText }}</ComboboxEmpty>
      <ComboboxViewport>
        <ComboboxGroup>
          <ComboboxItem
            v-for="option in options"
            :key="option.value"
            :value="option.value"
          >
            <span class="truncate">{{ option.label }}</span>
            <ComboboxItemIndicator>
              <Check class="size-4" />
            </ComboboxItemIndicator>
          </ComboboxItem>
        </ComboboxGroup>
      </ComboboxViewport>
    </ComboboxList>
  </Combobox>
</template>

<style scoped>
.multi-select-trigger {
  width: 100%;
  height: 2rem;
  justify-content: space-between;
  padding: 0 0.75rem;
  color: var(--foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background-color: color-mix(in srgb, var(--card) 80%, transparent);
}

.multi-select-trigger:hover,
.multi-select-trigger[aria-expanded="true"] {
  color: var(--foreground);
  border-color: var(--primary);
  background-color: color-mix(in srgb, var(--card) 90%, transparent);
}

.multi-select-clear {
  position: absolute;
  top: 50%;
  right: 2.25rem;
  transform: translateY(-50%);
  color: var(--muted-foreground);
}

.multi-select-clear:hover {
  color: #ffffff;
  background-color: transparent;
}
</style>
