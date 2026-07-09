<template>
  <div class="background-container">
    <q-page>
      <div class="content">
        <q-card class="card">
          <q-card-section>
            <div class="text-h4 text-weight-bold q-mb-xl text-tertiary">
              РАЗДЕЛ НЕДОСТУПЕН
            </div>

            <div class="text-h5 text-weight-medium q-mb-sm">
              Это тестовая среда Серафимы
            </div>
            <div class="text-h5 text-weight-medium q-mb-lg">
              К сожалению, у Вас нет доступа к этому разделу.
            </div>
            <div class="text-h7 text-weight-medium">
              Если вы хотите получить его, пожалуйста,<br />
              <a
                class="link"
                href="https://gandiva.irkutskoil.ru/Request/New?DepartmentId=1&CategoryId=50&RequestTypeId=1689&JobTypeId=9774"
                >подайте заявку</a
              >
            </div>
          </q-card-section>
          <q-card-section>
            <q-btn
              no-caps
              label="Открыть Серафиму"
              color="bg"
              text-color="accent"
              size="16px"
              href="https://serafima.dl.irkutskoil.ru/"
            />
          </q-card-section>
        </q-card>
      </div>
    </q-page>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.background-container {
  height: 100vh;
  background-image: url('/image/access-denied.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

.content {
  text-align: center;
  padding-top: 20%;
  .card {
    margin: 0 auto;
    width: 50%;
    max-width: 800px;
    padding: 20px;
    color: rgba($secondary, 0.7);
    a.link {
      color: $secondary;
      text-decoration: none;
      transition: color 0.3s ease;

      &:hover {
        text-decoration: underline;
        color: $accent;
      }
    }
  }
}
</style>
