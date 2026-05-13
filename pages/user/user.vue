<template>
  <view class="userLayout pageBg" v-if="userInfo">
    <view :style="{ height: getStatusBarHeight() + 'px' }"></view>
    <view class="userInfo" v-if="userInfo">
      <view class="avatar">
        <image src="../../static/images/youjian-gallery-icon-text.png" mode="aspectFill" />
      </view>
      <view class="ip">{{userInfo.IP}}</view>
      <view class="address"> 来自于：{{ userInfo.address?.province}}{{ userInfo.address?.city }} </view>
    </view>
    <view class="section">
      <view class="list">
        <navigator :url="item.url" class="row" v-for="(item,index) in list" :key="index">
          <view class="left">
            <uni-icons
              :type="item.icon"
              size="20"
            ></uni-icons>
            <view class="text">{{ item.text }}</view>
          </view>
          <view class="right">
            <view class="text">{{ item.count }}</view>
            <uni-icons type="right" size="15" color="#aaa"></uni-icons>
          </view>
        </navigator>
		<view class="row" >
          <view class="left">
            <uni-icons
              type="chatboxes-filled"
              size="20"
            ></uni-icons>
            <view class="text">联系客服</view>
          </view>
          <view class="right">
            <view class="text"></view>
            <uni-icons type="right" size="15" color="#aaa"></uni-icons>
          </view>
		  <!-- #ifdef MP -->
		  <button open-type="contact">联系客服</button>
		  <!-- #endif -->
		 
		  <!-- #ifndef MP -->
		  <button @click="callService">拨打电话</button>
		  <!-- #endif -->
        </view>
      </view>
    </view>
    <view class="section">
      <view class="list">
        <navigator :url="item.url" class="row" v-for="(item,index) in list2" :key="index">
          <view class="left">
            <uni-icons
              :type="item.icon"
              size="20"
            ></uni-icons>
            <view class="text">{{ item.text }}</view>
          </view>
          <view class="right">
            <view class="text"></view>
            <uni-icons type="right" size="15" color="#aaa"></uni-icons>
          </view>
        </navigator>
      </view>
    </view>
  </view>
  <view class="loadingLayout" v-else>
    <view :style="{ height: getStatusBarHeight() + 'px' }"></view>
    <uni-load-more status="loading"></uni-load-more>
  </view>
</template>

<script setup>
	import { reactive, ref } from 'vue';
  import { apiGetUserInfo } from "@/api/api.js";
	import { getStatusBarHeight } from "@/utils/system.js";
	const userInfo = ref({});
	const getUserInfo = async () => {
		let res = await apiGetUserInfo();
		console.log("🚀 ~ getUserInfo ~ res:", res)
		userInfo.value = res.data;
		list[0].count = res.data.downloadSize;
		list[1].count = res.data.scoreSize;
	}
	getUserInfo();
	const callService = () => {
		uni.makePhoneCall({
			phoneNumber: '13800138000'
		})
	}
	const list = reactive([
		{
			icon: 'download-filled',
			text: '我的下载',
			url: '/pages/classlist/classlist?name=我的下载&type=download',
      count:0,
		},
		{
			icon: 'star-filled',
			text: '我的评分',
			url: '/pages/classlist/classlist?name=我的评分&type=score',
      count:0,
		},
		
	])
	const list2 = reactive([
		{
			icon: 'notification-filled',
			text: '订阅更新',
			url: '/pages/notice/detail?id=653507c6466d417a3718e94b'
		},
		{
			icon: 'flag-filled',
			text: '常见问题',
			url: '/pages/notice/detail?id=6536358ce0ec19c8d67fbe82'
		}
	])
</script>

<style lang="scss">
.userLayout {
  .userInfo {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 50rpx 0;
    .avatar {
      width: 160rpx;
      height: 160rpx;
      border-radius: 50%;
      overflow: hidden;
      image {
        width: 100%;
        height: 100%;
      }
    }
    .ip {
      font-size: 44rpx;
      // font-weight: 600;
      color: #333;
      padding: 20rpx 0 5rpx;
    }
    .address {
      font-size: 28rpx;
      color: #aaa;
    }
  }
  .section {
    width: 690rpx;
    margin: 50rpx auto;
    border: 1px solid #eee;
    border-radius: 10rpx;
    box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.05);
    .list {
      .row {
		position: relative;
        display: flex;
        align-content: center;
        justify-content: space-between;
        padding: 0 30rpx;
        height: 100rpx;
        border-bottom: 1px solid #eee;
        &:last-child {
          border-bottom: none;
        }
        .left {
          display: flex;
          align-items: center;
		  :deep(){
			.uni-icons{
				color: $brand-theme-color !important;
			}
		  }
		  .text{
			padding-left: 20rpx;
			color: #666;
		  }
        }
        .right {
          display: flex;
          align-items: center;
		  .text{
			font-size: 28rpx;
			color: #aaa;
		  }
        }
		button{
			position: absolute;
			top: 0;
			left: 0;
			height: 100rpx;
			width: 100%;
			background-color: transparent;
			border: none;
			outline: none;
			opacity: 0;
		}
      }
    }
  }
}
</style>