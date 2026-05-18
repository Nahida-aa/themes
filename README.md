# themes

grub -> sddm -> plasma/look-and-feel -> wallpapers...

## wallpapers

### KDE

- https://github.com/KDE/plasma-workspace-wallpapers
- 系统壁纸: /usr/share/wallpapers 由 发行版或主题包提供
- 用户自定义壁纸: 通常:  ~/.local/share/wallpapers/

#### ScarletTree
https://discuss.kde.org/t/winner-announcement/9608
- /usr/share/wallpapers/ScarletTree/

是 less-busy 变体(减少元素)

#### garuda mokka
- /usr/share/wallpapers/Mokka-tree/
- /usr/share/wallpapers/garuda-mokka/
- /usr/share/wallpapers/garuda-wallpapers/
- /usr/share/wallpapers/Next/

## plasma/look-and-feel
貌似是 kde 的欢迎屏幕
```sh
sudo cp -f /home/aa/repos/env_ls/themes/plasma/look-and-feel/mio/contents/splash/images/Logo.png /usr/share/plasma/look-and-feel/Mokka/contents/splash/images/Logo.png
```
## 登录屏幕(sddm)
是一个独立的登录管理器，用 Qt 开发，可以与任何桌面环境（如 KDE、GNOME、XFCE）一起使用。

由登录管理器（如 SDDM、LightDM、GDM 等）负责，显示在你输入用户名和密码之前

- 系统 SDDM 主题: /usr/share/sddm/themes/
- 用户自定义 SDDM 主题: ~/.local/share/sddm/themes/
- KDE Plasma 默认使用 SDDM 作为登录管理器

### garuda mokka
- /usr/share/sddm/themes/Catppuccin-Mocha-Mauve/
- /usr/share/sddm/themes/Mokka/

## grub

/usr/share/grub/themes/catppuccin-mocha/

```sh
# 你可以使用如下命令将一个文件复制并覆盖另一个文件：
cp -f 源文件路径 目标文件路径
sudo cp -f /home/aa/repos/env_ls/themes/grub/background.old.png /usr/share/grub/themes/catppuccin-mocha/background.png
sudo cp -f /home/aa/repos/env_ls/themes/grub/logo.png /usr/share/grub/themes/catppuccin-mocha/logo.png

sudo cp -f /home/aa/repos/env_ls/themes/grub/icons/garuda.png /usr/share/grub/themes/catppuccin-mocha/icons/garuda.png
sudo cp -f /home/aa/repos/env_ls/themes/grub/icons/Garuda.png /usr/share/grub/themes/catppuccin-mocha/icons/Garuda.png
sudo cp -f /home/aa/repos/env_ls/themes/grub/icons/garudalinux.png /usr/share/grub/themes/catppuccin-mocha/icons/garudalinux.png
sudo cp -f /home/aa/repos/env_ls/themes/grub/icons/windows.png /usr/share/grub/themes/catppuccin-mocha/icons/windows.png
```