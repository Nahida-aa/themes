---
title: SDDM
description: "Simple Desktop Display Manager"
created_at: 2025-08-30T02:25:59Z
updated_at: 2025-08-30T02:25:59Z
tags: [kde]
---
`/etc/sddm.conf` 


由登录管理器（如 SDDM、LightDM、GDM 等）负责，显示在你输入用户名和密码之前。主题文件通常在 `/usr/share/sddm/themes/` 目录下。

SDDM 主题可能会影响扩展屏幕（多显示器）上的显示逻辑。

具体表现为：

主题的 QML 文件决定了登录界面在主屏幕还是扩展屏幕显示，以及显示内容的布局。
有些主题只在主屏幕显示登录框，扩展屏只显示背景或动画。
如果主题没有适配多屏，可能导致登录框显示在错误的屏幕，或者扩展屏幕只显示黑色/空白。
解决方法：

选择官方或适配良好的 SDDM 主题，通常能正确处理多屏显示。
修改主题 QML 文件，调整 Screen 相关参数，让登录框显示在指定屏幕。
KDE Plasma 可以在系统设置 > 登录屏幕（SDDM）里设置主屏幕。

## garuda-mokka-sddm-theme: Mokka

有多个界面

### 1. **用户列表界面**（默认模式）
- **显示条件**：当用户数量少于阈值且有足够空间时
- **特点**：显示用户头像列表，点击选择用户，只需输入密码
- **代码位置**：Main.qml 第 115-125 行的 `showUserList` 逻辑

### 2. **手动输入用户名界面**
- **显示条件**：通过点击"更换用户"按钮切换，或用户数量过多时
- **特点**：需要手动输入用户名和密码
- **代码位置**：Main.qml 第 277-301 行的 `userPromptComponent`

### 3. **界面切换机制**
主题通过以下方式实现界面切换：

**切换按钮**：
- "更换用户"图标（change_user.svg）：从用户列表切换到手动输入
- "用户提示"图标（system-user-prompt）：从手动输入切换回用户列表

**切换函数**：
```qml
function changeMainstackView(action) {
    action == 1 ? mainStack.push(userPromptComponent) : mainStack.pop()
    actionButtonsColumn.showChangeUserButton = !actionButtonsColumn.showChangeUserButton
}
```

### 4. **界面自适应逻辑**
```qml
showUserList: {
    if (!userListModel.hasOwnProperty("count") || !userListModel.hasOwnProperty("disableAvatarsThreshold"))
        return (userList.y + mainStack.y) > 0
    
    if (userListModel.count == 0) return false
    
    return userListModel.count <= userListModel.disableAvatarsThreshold && (userList.y + mainStack.y) > 0
}
```

### 5. **其他界面元素**
- **虚拟键盘界面**：可通过按钮切换显示/隐藏
- **会话选择**：底部的会话选择按钮
- **电源管理**：挂起、重启、关机按钮
- **系统信息**：时钟、电池状态、键盘布局

### 6. **视觉效果**
- 背景图片 + 高斯模糊效果
- 半透明登录表单背景
- 动画过渡效果
- 响应式布局

这个 Mokka 主题设计得相当智能，能根据用户数量、屏幕空间等条件自动选择最合适的登录界面，同时也允许用户手动切换界面模式。

### SDDM 官方概念：
- **Greeter**：登录界面程序
- **Theme**：主题
- **User Model**：用户模型
- **Session**：会话选择

### Mokka 主题的自定义命名：
- `showUserList`：显示用户列表（主题内部属性）
- `showUsernamePrompt`：显示用户名输入提示（主题内部属性）
- `userPromptComponent`：用户输入组件（QML 组件名）
- `changeMainstackView`：切换主界面视图（主题内部函数名）

**实际上 SDDM 只提供：**
- 用户数据模型（`userModel`）
- 会话管理（`sessionModel`）
- 登录验证接口（`sddm.login()`）
- 系统电源控制（`sddm.suspend/reboot/powerOff`）

**主题开发者可以：**
- 自由设计界面布局和交互方式
- 定义自己的组件和函数名称
- 决定何时显示用户列表或输入框
- 创建自定义的界面切换逻辑

这些"界面类型"名称是 Mokka 主题作者的创意命名，不同的 SDDM 主题可能会有完全不同的界面设计和命名方式。
