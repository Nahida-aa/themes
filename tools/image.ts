
import sharp from 'sharp';

/**
 * 等比例缩放图片
 * @param inputPath 输入图片路径
 * @param outputPath 输出图片路径
 * @param maxWidth 最大宽度
 * @param maxHeight 最大高度
 */
export async function resizeImageProportionally(
  inputPath: string,
  outputPath: string,
  maxWidth: number,
  maxHeight: number
): Promise<void> {
  await sharp(inputPath)
    .resize({
      width: maxWidth,
      height: maxHeight,
      fit: 'inside', // 保持比例，图片不会超过指定宽高
      withoutEnlargement: true // 不放大原图
    })
    .toFile(outputPath);
}

/**
 * 灰白风格处理并缩放图片
 * @param inputPath 输入图片路径
 * @param outputPath 输出图片路径
 * @param maxWidth 最大宽度
 * @param maxHeight 最大高度
 */
export async function grayscaleAndResizeImage(
  inputPath: string,
  outputPath: string,
  maxWidth: number,
  maxHeight: number
): Promise<void> {
  await sharp(inputPath)
    .resize({
      width: maxWidth,
      height: maxHeight,
      fit: 'inside',
      withoutEnlargement: true
    })
    .grayscale()
    .toFile(outputPath);
}

/**
 * 按比例缩放图片，只需指定宽度或高度
 * @param inputPath 输入图片路径
 * @param outputPath 输出图片路径
 * @param size 指定的宽度或高度
 * @param byWidth 是否按宽度缩放，true=按宽度，false=按高度
 */
export async function resizeImageByOneSide(
  inputPath: string,
  outputPath: string,
  size: number,
  byWidth: boolean = true
): Promise<void> {
  await sharp(inputPath)
    .resize(byWidth ? { width: size } : { height: size })
    .toFile(outputPath);
}
/**
 * 裁剪图片到指定宽度和高度，参数为空则保持原尺寸
 * @param inputPath 输入图片路径
 * @param outputPath 输出图片路径
 * @param targetWidth 目标宽度，可选
 * @param targetHeight 目标高度，可选
 */
export async function cropImage(
  inputPath: string,
  outputPath: string,
  targetWidth?: number,
  targetHeight?: number
): Promise<void> {
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const width = targetWidth ?? metadata.width;
  const height = targetHeight ?? metadata.height;
  if (!width || !height) throw new Error('无法获取图片尺寸');
  const left = Math.floor(((metadata.width ?? width) - width) / 2);
  const top = Math.floor(((metadata.height ?? height) - height) / 2);
  await image
    .extract({ left, top, width, height })
    .toFile(outputPath);
}

async function main() {
  // await resizeImageProportionally(
  //   '/home/aa/repos/env_ls/themes/images/mokka-fastfetch.png',
  //   '/home/aa/repos/env_ls/themes/images/mokka-fastfetch-32x32.png',
  //   32,
  //   32
  // );
  // 示例：灰度处理并缩放
  // await grayscaleAndResizeImage(
  //   '/home/aa/repos/env_ls/themes/images/mokka-fastfetch.png',
  //   '/home/aa/repos/env_ls/themes/images/mokka-fastfetch-grayscale-32x32.png',
  //   32,
  //   32
  // );
  // 示例：等比例缩放
  // await resizeImageByOneSide(
  //   '/home/aa/repos/env_ls/themes/images/grub_background.webp',
  //   '/home/aa/repos/env_ls/themes/images/grub_background-_x480.png',
  //   480,
  //   false
  // );
  // 剪切图片宽度
  await cropImage(
    '/home/aa/repos/env_ls/themes/images/windows.png',
    '/home/aa/repos/env_ls/themes/images/windows-210x210.png',
    210, 210
  );
}

main();

// sudo find / -name mokka-fastfetch-100x100.png 2>/dev/null