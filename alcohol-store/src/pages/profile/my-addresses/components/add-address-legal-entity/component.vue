<template>
  <div :class="b()">
    <UiInput
      v-model="form.street"
      :class="b('street')"
      input-type="text"
      label="Улица*"
      placeholder="Укажите улицу"
      @update:model-value="form.street = $event"
    />

    <div :class="b('address')">
      <UiInput
        v-model="form.house"
        :class="b('house')"
        input-type="text"
        label="Дом*"
        placeholder="Укажите дом"
        width="220px"
        @update:model-value="form.house = $event"
      />
      <UiInput
        v-model="form.apartment"
        :class="b('home')"
        input-type="text"
        label="Квартира"
        placeholder="Укажите квартиру"
        width="220px"
        @update:model-value="form.apartment = $event"
      />
    </div>

    <FormTextarea
      v-model="form.comment"
      :class="b('textarea')"
      :rows="12"
      :label="'Комментарий курьеру*'"
      placeholder="Укажите дополнительные пожелания или инструкции для курьера"
    />

    <UiButton
      :class="b('button-save')"
      :size="BtnSizes.VerySlim"
      name="Сохранить адрес"
      @click="onSaveAddress"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';

const form = reactive({
  street: '',
  house: '',
  apartment: '',
  comment: '',
});

const favoriteStore = useFavoriteStore();

async function onSaveAddress() {
  const deliveryForm = {
    regionId: 'msk',
    address: `г Москва, ${form.street}, д ${form.house}${form.apartment ? `, кв ${form.apartment}` : ''}`,
    cordsAddress: `г Москва, ${form.street}, д ${form.house}${form.apartment ? `, кв ${form.apartment}` : ''}`,
    latitude: 55.7278791,
    longitude: 37.4495925,
    active: false,
    entrance: '',
    floor: '',
    apartment: form.apartment || '',
  };

  try {
    await favoriteStore.saveAddress(deliveryForm);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e);
  }
}

const { b } = useStyle('add-address-legal-entity');
</script>

<style scoped lang="scss">
$block: 'add-address-legal-entity';

.#{$block} {
  &__street {
    margin-top: 16px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__address {
    margin-top: 12px;
    @include small-desktop {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }

  &__home {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 0;
    }
  }

  &__textarea {
    margin-top: 12px;
  }

  &__button-save {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }
}
</style>
