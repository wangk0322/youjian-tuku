<template>
  <view class="layout">
    <view class="navbar">
      <view
        class="statusBar"
        :style="{ height: getStatusBarHeight() + 'px',marginLeft: getLeftIconLeft() + 'px' }"
      ></view>
      <view class="titleBar" :style="{ height: getTitleBarHeight() + 'px' }">
        <view class="title">{{ title }}</view>
        <navigator url="/pages/search/search" class="search">
          <uni-icons
            type="search"
            color="#888"
            size="18"
            class="icon"
          ></uni-icons>
          <text class="text">搜索</text>
        </navigator>
      </view>
    </view>
    <view class="fill" :style="{ height: getFillHeight() + 'px' }"></view>
  </view>
</template>

<script setup>
import { getStatusBarHeight, getTitleBarHeight,getFillHeight,getLeftIconLeft } from "@/utils/system.js";
defineProps({
  title: {
    type: String,
    default: '壁纸'
  }
})

</script>
<style lang="scss">
.layout {
 
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 10;
	background: linear-gradient(to bottom, rgba(0, 0, 0, 0), #fff 400rpx),
    linear-gradient(to right, #beecd8 20%, #f4e2d8);
    .statusBar {
    }
    .titleBar {
      display: flex;
      align-items: center;
      padding: 0 30rpx;
      .title {
        font-size: 22px;
        color: $text-font-color-1;
        font-weight: 700;
      }
      .search {
        width: 220rpx;
        height: 50rpx;
        border-radius: 60rpx;
        background: rgba(255, 255, 255, 0.4);
        border: 1px solid #fff;
        margin-left: 30rpx;
        color: #999;
        font-size: 28rpx;
        display: flex;
        align-items: center;
        .icon {
          margin-left: 5rpx;
        }
        .text {
          padding-left: 10rpx;
        }
      }
    }
  }
}
</style>