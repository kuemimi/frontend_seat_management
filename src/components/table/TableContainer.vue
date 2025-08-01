<script setup lang="ts"></script>
<template>
  <div class="flex size-full flex-col overflow-hidden rounded-md shadow-[0px_0px_2px_0px_#000108]">
    <div class="bg-primary flex gap-2"><slot name="header"></slot></div>
    <slot name="table"></slot>
  </div>
</template>
