import fs from 'fs';
import { routerName, pagesByTheme } from '../src/router/model.ts';
import { THEME } from '../src/shared/lib/theme';

const BRANDS_FILE = './result-routes/enum-brands.json';
const ROUTE_NAMES = './result-routes/enum-route-names.json';
const ROUTES_366 = './result-routes/routes-366.ru.json';
const ROUTES_GZ = './result-routes/routes-gz.ru.json';
const ROUTES_LOT = './result-routes/routes-lot.ru.json';

class BuldProject {
  async start() {
    // удалим старый файл
    await this.deleteFiles();

    await this.generateBrands();

    await this.formRouteNames();

    await this.formRoute366();

    await this.formRouteGz();

    await this.formRouteLot();

    // eslint-disable-next-line
    console.log('👍 Все супер! Сгенерировали json файлы :)');
  }

  async generateBrands() {
    const list: Array<string> = [];

    Object.keys(THEME).forEach((key) => {
      // @ts-ignore
      const value = THEME[key];

      list.push(`"${key}": "${this.formBrand(value)}"`);
    });

    await this.writeFile(
      BRANDS_FILE,
      `{
  ${list.join(',\n  ')}
}`,
    );
  }

  async formRouteNames() {
    const list: Array<string> = [];

    Object.keys(routerName).forEach((key) => {
      // @ts-ignore
      const value = routerName[key];

      list.push(`"${key}": "${value}"`);
    });

    await this.writeFile(
      ROUTE_NAMES,
      `{
  ${list.join(',\n  ')}
}`,
    );
  }

  async formRoute366() {
    const list: Array<string> = [];
    const obj = pagesByTheme[THEME.THIRTY_SIX_SIX];

    Object.keys(obj).forEach((key) => {
      // @ts-ignore
      const value = obj[key];

      list.push(`"${key}": "${value}"`);
    });

    await this.writeFile(
      ROUTES_366,
      `{
  ${list.join(',\n  ')}
}`,
    );
  }

  async formRouteGz() {
    const list: Array<string> = [];
    const obj = pagesByTheme[THEME.GZ];

    Object.keys(obj).forEach((key) => {
      // @ts-ignore
      const value = obj[key];

      list.push(`"${key}": "${value}"`);
    });

    await this.writeFile(
      ROUTES_GZ,
      `{
  ${list.join(',\n  ')}
}`,
    );
  }

  async formRouteLot() {
    const list: Array<string> = [];
    const obj = pagesByTheme[THEME.LOT];

    Object.keys(obj).forEach((key) => {
      // @ts-ignore
      const value = obj[key];

      list.push(`"${key}": "${value}"`);
    });

    await this.writeFile(
      ROUTES_LOT,
      `{
  ${list.join(',\n  ')}
}`,
    );
  }

  formBrand(name: string) {
    return `${name}.ru`;
  }

  removeFile(path: string) {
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

          return resolve(true);
        });
      } else {
        resolve(true);
      }
    });
  }

  async writeFile(filename: string, data: any) {
    fs.writeFileSync(filename, data, { flag: 'a+' });
  }

  async deleteFiles() {
    await this.removeFile(BRANDS_FILE);
    await this.removeFile(ROUTE_NAMES);
    await this.removeFile(ROUTES_366);
    await this.removeFile(ROUTES_GZ);
    await this.removeFile(ROUTES_LOT);
    return true;
  }
}

const build = new BuldProject();
build.start();
