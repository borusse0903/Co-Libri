const fs = require('node:fs/promises');
const path = require('node:path');

module.exports = async function afterPack(context) {
  const manifest = process.env.CO_LIBRI_WINDOWS_MANIFEST;
  if (!manifest || context.electronPlatformName !== 'win32') return;

  const appDirectory = path.resolve(context.appOutDir);
  const executable = context.packager.appInfo.productFilename + '.exe';
  if (!(await fs.stat(path.join(appDirectory, executable))).isFile()) {
    throw new Error('The packaged Co-Libri executable is missing.');
  }
  await fs.writeFile(manifest, JSON.stringify({ appDirectory, executables: [executable] }), { flag: 'wx' });
};
