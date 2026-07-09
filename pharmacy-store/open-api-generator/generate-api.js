import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';

const Services = {
  product: 'http://gitlab.test.env:8070/product-search/v3/api-docs',
  // locale: 'http://gitlab.test.env:8070/locale/v3/api-docs',
  // auth: 'http://gitlab.test.env:8070/auth/v3/api-docs',
  // base: 'http://gitlab.test.env:8070/v3/api-docs',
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
    await this.removeFile(this.generatedNewApiPath());
    return true;
  }

  async deleteOldApi() {
    await this.removeFile(this.generatedApiPath());
    return true;
  }

  async moveApi() {
    await this.runCommand(
      `mv ${this.generatedNewApiPath()} ${this.generatedApiPath()}`,
    );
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

    const generatePath = `${this.generatedNewApiPath()}\\${serviceKey}`;

    const command = `npx openapi-generator-cli generate -i ${filePath} -g typescript-axios -o ${generatePath} --additional-properties=withSeparateModelsAndApi=true,modelPackage=models,apiPackage=api`;

    await this.runCommand(command);

    await this.removeFile(`${generatePath}/git_push.sh`);
    await this.removeFile(`${generatePath}/.gitignore`);
    await this.removeFile(`${generatePath}/.npmignore`);
    await this.removeFile(`${generatePath}/.openapi-generator-ignore`);
    await this.removeFile(`${generatePath}/.openapi-generator`);

    return this.generateNewApi(index + 1);
  }

  removeFile(path) {
    return new Promise((resolve, reject) => {
      if (fs.existsSync(path)) {
        fs.unlink(path, (error) => {
          if (error !== null) {
            // eslint-disable-next-line
            console.log(
              `An error occurred while deleting the file: ${path}. Error: ${error}`,
            );
            process.exit(1);
            // eslint-disable-next-line no-unreachable
            return reject(error);
          }

          return resolve();
        });
      } else {
        resolve();
      }
    });
  }

  // выполнение команды
  runCommand(command) {
    return new Promise((resolve, reject) => {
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
          // eslint-disable-next-line no-unreachable
          return reject(error);
        }

        // все прошло успешно
        resolve();
      });
    });
  }
}

const generator = new GenerateApi();
generator.start();
