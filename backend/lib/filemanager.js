const directory = process.cwd() + '/frontend/assets/domains/';

const decode = function (value) {
  return decodeURIComponent(Buffer.from(value, 'base64').toString('utf8'));
};

export default {
  get: function (id, host) {
    return directory + host + '/' + decode(id);
  },
};
