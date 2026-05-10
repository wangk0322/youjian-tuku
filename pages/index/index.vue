<template>
  <view class="homeLayout pageBg">
    <custom-nav-bar title="推荐"></custom-nav-bar>
    <view class="banner">
      <swiper
        indicator-dots
        indicator-color="rgba(255,255,255,0.5)"
        indicator-active-color="#fff"
        autoplay
        circular
      >
        <swiper-item v-for="item in bannerList" :key="item._id">
          <navigator
            v-if="item.target == 'miniProgram' && item.appid"
            :path="miniProgramPath(item)"
            class="link"
            target="miniProgram"
            open-type="navigate"
            version="release"
            :app-id="item.appid"
            hover-class="none"
          >
            <image :src="item.picurl" mode="aspectFill"></image>
          </navigator>

          <navigator
            v-else
            :url="`/pages/classlist/classlist?${item.url}`"
            class="link"
          >
            <image :src="item.picurl" mode="aspectFill"></image>
          </navigator>
        </swiper-item>
      </swiper>
    </view>
    <view class="notice">
      <view class="left">
        <uni-icons type="sound-filled" size="20"></uni-icons>
        <text class="text">公告</text>
      </view>
      <view class="center">
        <swiper vertical interval="1500" autoplay duration="300" circular>
          <swiper-item v-for="item in noticeList" :key="item._id">
            <navigator
              hover-class="none"
              :url="`/pages/notice/detail?id=${item._id}`"
            >
              {{ replaceBrandText(item.title) }}
            </navigator>
          </swiper-item>
        </swiper>
      </view>
      <view class="right">
        <uni-icons type="right" size="16" color="#333"></uni-icons>
      </view>
    </view>
    <view class="select">
      <common-title>
        <template #name> 每日推荐 </template>
        <template #custom>
          <view class="date">
            <uni-icons type="calendar" size="18"></uni-icons>
            <view class="text">
              <uni-dateformat :date="Date.now()" format="dd"></uni-dateformat>
            </view>
          </view>
        </template>
      </common-title>
      <view class="content">
        <scroll-view scroll-x>
          <view
            class="box"
            v-for="item in randomPicList"
            :key="item._id"
            @click="preview(item._id)"
          >
            <image :src="item.smallPicurl" mode="scaleToFill" />
          </view>
        </scroll-view>
      </view>
    </view>
    <view class="theme">
      <common-title>
        <template #name>专题精选</template>
        <template #custom>
          <navigator url="/pages/classify/classify" open-type="reLaunch" class="more"> More+ </navigator>
        </template>
      </common-title>
      <view class="content">
        <theme-item
          v-for="item in classifyList"
          :key="item._id"
          :item="item"
        ></theme-item>
        <theme-item is-more></theme-item>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import {
  apiGetBanner,
  apiGetRandomPic,
  apiGetNotice,
  apiGetClassify,
} from "@/api/api.js";
const bannerList = ref([]);
const randomPicList = ref([]);
const noticeList = ref([]);
const classifyList = ref([]);
const miniProgramPath = (item) => {
	const p = item?.url;
	return p == null || p === "" ? "" : String(p);
};
const getBanner = async () => {
  let res = await apiGetBanner();
  bannerList.value = res.data;
};
const getRandomPic = async () => {
  let res = await apiGetRandomPic();
  randomPicList.value = res.data;
};

const getNotice = async () => {
  let res = await apiGetNotice({ select: true, page: 1, pageSize: 10 });
  noticeList.value = res.data;
};
const getClassify = async () => {
  let res = await apiGetClassify({ select: true });
  classifyList.value = res.data;
};

getBanner();
getRandomPic();
getNotice();
getClassify();
const preview = (id) => {
  uni.setStorageSync("storageClassList", randomPicList.value);
  uni.navigateTo({
    url: `/pages/preview/preview?id=${id}`,
  });
};
//分享
onShareAppMessage((res) => {
  return {
    title: "有间壁纸",
    path: `/pages/index/index`,
  };
});

//分享朋友圈
onShareTimeline((res) => {
  return {
    title: "有间壁纸",
  };
});
</script>

<style lang="scss" scoped>
.homeLayout {
  .banner {
    width: 750rpx;
    padding: 30rpx 0;
    swiper {
      width: 750rpx;
      height: 340rpx;
      &-item {
        width: 100%;
        height: 100%;
        padding: 0 30rpx;
        .link {
          width: 100%;
          height: 100%;
        }
        image {
          width: 100%;
          height: 100%;
          border-radius: 10rpx;
        }
      }
    }
  }
  .notice {
    width: 690rpx;
    height: 80rpx;
    line-height: 80rpx;
    background-color: #f8f8f8;
    display: flex;
    align-items: center;
    margin: 0 auto;
    border-radius: 80rpx;
    .left {
      width: 140rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      :deep() {
        .uni-icons {
          color: $brand-theme-color !important;
        }
      }

      .text {
        font-weight: 600;
        font-size: 28rpx;
        color: $brand-theme-color;
        margin-left: 5rpx;
      }
    }
    .center {
      flex: 1;
      height: 100%;
      swiper {
        height: 100%;
        &-item {
          height: 100%;
          font-size: 30rpx;
          color: #666;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
    .right {
      width: 70rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .select {
    padding-top: 50rpx;
    .date {
      color: $brand-theme-color;
      display: flex;
      align-items: center;
      :deep() {
        .uni-icons {
          color: $brand-theme-color !important;
        }
      }
      .text {
        margin-left: 5rpx;
      }
    }
    .content {
      width: 720rpx;
      margin-left: 30rpx;
      margin-top: 30rpx;
      scroll-view {
        white-space: nowrap;
        .box {
          width: 200rpx;
          height: 430rpx;
          display: inline-block;
          margin-right: 15rpx;
          image {
            width: 100%;
            height: 100%;
            border-radius: 10rpx;
          }
          &:last-child {
            margin-right: 30rpx;
          }
        }
      }
    }
  }
  .theme {
    padding-top: 50rpx;
    .more {
      color: $brand-theme-color;
      font-size: 32rpx;
      margin-left: 10rpx;
    }
    .content {
      margin-top: 30rpx;
      padding: 0 30rpx;
      display: grid;
      gap: 15rpx;
      grid-template-columns: repeat(3, 1fr);
    }
  }
}
</style>
