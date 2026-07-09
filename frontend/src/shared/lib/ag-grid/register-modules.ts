//Обязательно нужно для регистрации ag grid иначе ругается и не работают таблицы

import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);
