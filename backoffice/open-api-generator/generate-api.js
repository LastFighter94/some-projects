import { exec } from 'child_process';
import path from 'path';

const Services = {
  locale: 'http://flex-infra.ru:8080/locale/v3/api-docs',
  auth: 'http://flex-infra.ru:8081/auth/v3/api-docs',
  category: 'http://flex-infra.ru:18080/category/v3/api-docs',
  product: 'http://flex-infra.ru:18081/product/v3/api-docs',
  multimedia: 'http://flex-infra.ru:8084/multimedia/v3/api-docs',
  link: 'http://flex-infra.ru:8085/link/v3/api-docs',
  oms: 'http://flex-infra.ru:18086/oms-admin/v3/api-docs',
  payment: 'http://flex-infra.ru:8087/payment/v3/api-docs',
  cms: 'http://flex-infra.ru:8091/cms/v3/api-docs',
  userAuth: 'http://flex-infra.ru:8008/user-auth/v3/api-docs',
  productSearch: 'http://flex-infra.ru:18082/product-search/v3/api-docs',
  featureToggle: 'http://flex-infra.ru:8089/featuretoggle/v3/api-docs',
  // base: 'http://flex-infra.ru:8070/v3/api-docs',
};

class GenerateApi {
  async start() {
    // удалим на всякий - если задублировалось
    await this.deleteOldNewApi();

    // закинем в новую папку
    await this.generateNewApi();

    // удалим старую папку
    await this.deleteOldApi();

    // переместим новое апи в старую папку
    await this.moveApi();

    // eslint-disable-next-line
    console.log('👍 Все супер! Сгенерировали :)');
  }

  async deleteOldNewApi() {
    await this.runCommand(`rm -rf ${this.generatedNewApiPath()}`);
    return true;
  }

  async deleteOldApi() {
    await this.runCommand(`rm -rf ${this.generatedApiPath()}`);
    return true;
  }

  async moveApi() {
    await this.runCommand(`mv ${this.generatedNewApiPath()} ${this.generatedApiPath()}`);
    return true;
  }

  // куда складывать готовое апи
  generatedApiPath() {
    return path.resolve(path.dirname(''), './src/api/generated');
  }

  // куда складывать новое апи
  generatedNewApiPath() {
    return path.resolve(path.dirname(''), './src/api/new-generated');
  }

  async generateNewApi(index = 0) {
    const services = Object.keys(Services);
    const serviceKey = services[index];

    if (!serviceKey) {
      return true;
    }

    // так можно через локальный файл сгенерировать
    // const filePath = path.resolve(path.dirname(''), `./open-api-yaml/${Services[serviceKey]}`);

    // так напрямую с сервера забираем yaml файл и генерим
    const filePath = Services[serviceKey];

    const generatePath = `${this.generatedNewApiPath()}/${serviceKey}`;

    const command = `npx openapi-generator-cli generate -i ${filePath} -g typescript-axios -o ${generatePath} --additional-properties=withSeparateModelsAndApi=true,modelPackage=models,apiPackage=api`;

    await this.runCommand(command);

    await this.runCommand(`rm -rf ${generatePath}/git_push.sh`);

    await this.runCommand(`rm -rf ${generatePath}/.gitignore`);

    await this.runCommand(`rm -rf ${generatePath}/.npmignore`);

    await this.runCommand(`rm -rf ${generatePath}/.openapi-generator-ignore`);

    await this.runCommand(`rm -rf ${generatePath}/.openapi-generator`);

    return this.generateNewApi(index + 1);
  }

  // выполнение команды
  runCommand(command) {
    return new Promise((resolve) => {
      // eslint-disable-next-line consistent-return
      exec(command, (error, stdout, stderr) => {
        // eslint-disable-next-line
        console.log(`stderr: ${stderr}`);
        // eslint-disable-next-line
        console.log(`stdout: ${stdout}`);

        // произошла ошибка
        if (error !== null) {
          // eslint-disable-next-line
          console.log(`exec error: ${error}`);
          // eslint-disable-next-line
          process.exit(1);
        }

        // все прошло успешно
        resolve();
      });
    });
  }
}

const generator = new GenerateApi();
generator.start();
