import _ from 'lodash';

const defaults = {
  theme: 'light',
  lang: 'pt-BR',
  notifications: true,
};

export function updateUserConfig(currentConfig: any, userInput: any) {
  return _.merge(currentConfig, userInput);
}

export function setNestedValue(obj: any, path: string, value: any) {
  _.set(obj, path, value);
  return obj;
}
