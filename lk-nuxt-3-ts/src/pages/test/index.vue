<template>
  <h1>Hello mock project</h1>

  <p @click="register">register</p>

  <TestComponent />

  <input v-model="code" type="number" />

  {{ code }}

  <p @click="confirm">confirm</p>

  <p @click="testRequestAfterAuth">testRequestAfterAuth</p>

  <p @click="globalStore.logout()">LOGOUT</p>

  <div>
    <div v-if="pending">Загрузка...</div>
    <div v-else-if="error">Ошибка: {{ error.message }}</div>

    <ul v-else>
      <li v-for="city in data?.cities" :key="city.id">
        {{ city }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { registrationApi } from '~/entities/registration';
import { TestComponent } from '~/pages/test/components';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { userApi } from '~/entities/user';
import { dictionaryApi } from '~/entities/dictionary';

// так SSR работает
// const { data, pending, error } = await useAsyncData('cities', async () => {
//   const res = await fetch('https://api.moydevice.ru/api/v3/info/cities/');
//   // const res = await dictionaryApi.getCityDict();
//
//   if (!res.ok) throw new Error('Ошибка загрузки городов');
//   return res.json();
// });

// так SSR тоже работает
const { data, pending, error } = await useAsyncData('cities', async () => {
  return dictionaryApi.getCityDict();
});

// по сути только из-за токена сейчас ssr моменты не прокатывают

const globalStore = useGlobalStore();

const code = ref<number>(0);

const register = async () => {
  await registrationApi.sendPhone({
    phone: (process.env.phonecode ?? '7') + 9842720298,
    type: process.env.clienttype ?? '2',
    roistat: null,
  });
};

const confirm = async () => {
  const test = await registrationApi.confirmationUser({
    code: String(code.value),
    phone: (process.env.phonecode ?? '7') + 9842720298,
  });

  globalStore.setTokenValue(test?.token ?? '');
};

const testRequestAfterAuth = async () => {
  const userInfo = await userApi.getUserInfo();
  console.log(userInfo);
};
</script>

<style lang="scss"></style>
