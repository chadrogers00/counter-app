<script setup lang="ts">
const step = defineModel<number>('step', { required: true })
const min = defineModel<number | null>('min', { required: true })
const max = defineModel<number | null>('max', { required: true })

const minRules = [
  (v: number | null) =>
    v === null || max.value === null || v <= max.value || 'Min must be less than or equal to max',
]

const maxRules = [
  (v: number | null) =>
    v === null ||
    min.value === null ||
    v >= min.value ||
    'Max must be greater than or equal to min',
]
</script>

<template>
  <div class="pa-3 d-flex flex-column ga-4">
    <h4 class="text-h6 font-weight-medium">Settings</h4>
    <div class="d-flex ga-2 flex-column">
      <p class="text-subtitle-2">Step Size</p>
      <v-btn-toggle v-model="step" class="d-flex" mandatory>
        <v-btn
          v-for="value in [1, 5, 10]"
          :key="value"
          :value="value"
          variant="tonal"
          class="text-none font-weight-bold"
          rounded="md"
        >
          {{ value }}
        </v-btn>
      </v-btn-toggle>
    </div>
    <div class="d-flex ga-2 flex-row">
      <div class="d-flex flex-column ga-2 w-100">
        <p class="text-subtitle-2">Min Value</p>
        <v-text-field
          v-model.number="min"
          type="number"
          :rules="minRules"
          placeholder="No Limit"
        ></v-text-field>
      </div>
      <div class="d-flex flex-column ga-2 w-100">
        <p class="text-subtitle-2">Max Value</p>
        <v-text-field
          v-model.number="max"
          type="number"
          :rules="maxRules"
          placeholder="No Limit"
        ></v-text-field>
      </div>
    </div>
  </div>
</template>
