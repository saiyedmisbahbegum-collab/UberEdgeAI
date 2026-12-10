
const { withProjectBuildGradle } = require('@expo/config-plugins');

module.exports = function withFirebaseBom(config, { bom }) {
  return withProjectBuildGradle(config, (config) => {
    const marker = `firebase: [bom: '${bom}']`;

    if (!config.modResults.contents.includes(marker)) {
      config.modResults.contents += `
project.ext {
  set('react-native', [versions: [firebase: [bom: '${bom}']]])
}
`;
    }

    return config;
  });
};
