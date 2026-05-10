<template>
  <view class="previewLayout" v-if="currentInfo">
    <swiper circular :current="currentIndex" @change="changeSwiper">
      <swiper-item v-for="(item, index) in classList" :key="item._id">
        <image
          v-if="readImg.includes(index)"
          @click="maskChange"
          :src="item.picurl"
          mode="aspectFill"
        />
      </swiper-item>
    </swiper>
    <view class="mask" v-if="maskState">
      <view
        class="goback"
        @click="goBack"
        :style="{ top: getStatusBarHeight() + 'px' }"
      >
        <uni-icons type="back" size="20" color="#fff"></uni-icons>
      </view>
      <view class="count">{{ currentIndex + 1 }} / {{ classList.length }}</view>
      <view class="time">
        <uni-dateformat :date="Date.now()" format="hh:mm" />
      </view>
      <view class="date">
        <uni-dateformat :date="Date.now()" format="yyyy年MM月dd日" />
      </view>
      <view class="footer">
        <view class="box" @click="infoPopupShow">
          <uni-icons type="info" size="28"></uni-icons>
          <view class="text">信息</view>
        </view>
        <view class="box" @click="clickScore">
          <uni-icons type="star" size="28"></uni-icons>
          <view class="text">{{ currentInfo.userScore || 5 }}分</view>
        </view>
        <view class="box" @click="clickDownload">
          <uni-icons type="download" size="23"></uni-icons>
          <view class="text">下载</view>
        </view>
      </view>
    </view>
    <uni-popup ref="infoPopup" type="bottom">
      <view class="infoPopup">
        <view class="popHeader">
          <view></view>
          <view class="title">信息</view>
          <view class="close" @click="infoPopupClose">
            <uni-icons type="closeempty" color="#999" size="18"></uni-icons>
          </view>
        </view>
        <scroll-view scroll-y>
          <view class="content">
            <view class="row">
              <view class="label">壁纸ID：</view>
              <text :user-select="true" class="value">{{
                currentInfo._id
              }}</text>
            </view>
            <!-- <view class="row">
              <view class="label">分类：</view>
              <text class="value class"></text>
            </view> -->
            <view class="row">
              <view class="label">发布者：</view>
              <text class="value">{{ currentInfo.nickname }}</text>
            </view>
            <view class="row">
              <view class="label">评分：</view>
              <view class="value rateBox">
                <uni-rate
                  readonly
                  touchable="false"
                  size="16"
                  v-model="currentInfo.score"
                ></uni-rate>
                <text class="score">{{ currentInfo.score }}分</text>
              </view>
            </view>
            <view class="row">
              <text class="label">摘要：</text>
              <view class="value"> {{ currentInfo.description }}</view>
            </view>
            <view class="row">
              <view class="label">标签：</view>
              <view class="value tabs">
                <view
                  class="tab"
                  v-for="(item, index) in currentInfo.tabs"
                  :key="index"
                  >{{ item }}</view
                >
              </view>
            </view>
            <view class="copyright">
              声明：本图片来用户投稿，非商业使用，用于免费学习交流，如侵犯了您的权益，您可以拷贝壁纸ID举报至平台，邮箱513894357@qq.com，管理将删除侵权壁纸，维护您的权益。
            </view>
            <view class="safe-area-inset-bottom"></view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
    <uni-popup ref="scorePopup" :is-mask-click="false" type="center">
      <view class="scorePopup">
        <view class="popHeader">
          <view></view>
          <view class="title">{{ isScore ? "已评分过了~" : "壁纸评分" }}</view>
          <view class="close" @click="scorePopupClose">
            <uni-icons type="closeempty" color="#999" size="18"></uni-icons>
          </view>
        </view>
        <view class="content">
          <uni-rate
            v-model="score"
            disabled-color="#ffca3e"
            :disabled="isScore"
            allow-half
          ></uni-rate>
          <text class="text">{{ score }}分</text>
        </view>
        <view class="footer">
          <button
            @click="scorePopupConfirm"
            type="default"
            :disabled="!score || isScore"
            size="mini"
            plain
          >
            确认评分
          </button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad, onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import { getStatusBarHeight } from "@/utils/system.js";
import {
  apiSetupScore,
  apiWriteDownload,
  apiGetDetailWall,
} from "@/api/api.js";
import { getoHome } from "@/utils/common.js";
const maskState = ref(true);
const score = ref(0);
const classList = ref([]);
const currentIndex = ref(0);
const currentId = ref(null);
const readImg = ref([]);
const currentInfo = ref({});
const isScore = ref(false);
onLoad(async (options) => {
  currentId.value = options.id;
  if (options.type == "share") {
    let res = await apiGetDetailWall({
      id: options.id,
    });
    classList.value = res.data.map((item) => {
      return {
        ...item,
        picurl: item.smallPicurl.replace("_small.webp", ".jpg"),
      };
    });
  }
  if(!options.id){
    getoHome();
    return;
  }
 
  currentIndex.value = classList.value.findIndex(
    (item) => item._id === options.id
  );
  currentInfo.value = classList.value[currentIndex.value];
  imageFun();
});
const storageClassList = uni.getStorageSync("storageClassList") || [];
classList.value = storageClassList.map((item) => {
  return {
    ...item,
    picurl: item.smallPicurl.replace("_small.webp", ".jpg"),
  };
});

const imageFun = () => {
  readImg.value.push(
    currentIndex.value <= 0
      ? classList.value.length - 1
      : currentIndex.value - 1,
    currentIndex.value,
    currentIndex.value >= classList.value.length - 1
      ? 0
      : currentIndex.value + 1
  );
  readImg.value = [...new Set(readImg.value)];
};
const changeSwiper = (e) => {
  currentIndex.value = e.detail.current;
  currentInfo.value = classList.value[currentIndex.value];
  imageFun();
};
const maskChange = () => {
  maskState.value = !maskState.value;
};
const goBack = () => {
  uni.navigateBack({
    success: () => {},
    fail: () => {
      uni.reLaunch({
        url: "/pages/index/index",
      });
    },
  });
};
// 信息弹窗
const infoPopup = ref(null);
const infoPopupShow = () => {
  infoPopup.value.open();
};
const infoPopupClose = () => {
  infoPopup.value.close();
};

// 评分弹窗
const scorePopup = ref(null);
const clickScore = () => {
  if (currentInfo.value.userScore) {
    isScore.value = true;
    score.value = currentInfo.value.userScore;
  }
  scorePopup.value.open();
};
const scorePopupClose = () => {
  scorePopup.value.close();
  score.value = 0;
  isScore.value = false;
};
const scorePopupConfirm = async () => {
  uni.showLoading({
    title: "评分中...",
  });
  let res = await apiSetupScore({
    classid: currentInfo.value.classid,
    wallId: currentInfo.value._id,
    userScore: score.value,
  });
  uni.hideLoading();
  if (res.errCode === 0) {
    uni.showToast({
      title: "评分成功",
      icon: "success",
    });
    classList.value[currentIndex.value].userScore = score.value;
    uni.setStorageSync("storageClassList", classList.value);
    scorePopupClose();
  }
};
const clickDownload = async () => {
  // #ifdef H5
  uni.showModal({
    content: "请长按图片保存",
    showCancel: false,
  });
  // #endif
  // #ifndef H5
  try {
    uni.showLoading({
      title: "下载中...",
      mask: true,
    });
    let res = await apiWriteDownload({
      classid: currentInfo.value.classid,
      wallId: currentInfo.value._id,
    });
    if (res.errCode != 0) throw res;
    uni.getImageInfo({
      src: currentInfo.value.picurl,
      success: (res) => {
        uni.saveImageToPhotosAlbum({
          filePath: res.path,
          success: (res) => {
            uni.showToast({
              title: "保存成功",
              icon: "success",
            });
          },
          fail: (err) => {
            if (err.errMsg == "saveImageToPhotosAlbum:fail cancel") {
              uni.showToast({
                title: "保存失败，请重新点击下载",
                icon: "none",
              });
              return;
            }
            uni.showModal({
              title: "提示",
              content: "需要授权才能保存图片",
              showCancel: true,
              success: (res) => {
                if (res.confirm) {
                  uni.openSetting({
                    success: (setting) => {
                      console.log("🚀 ~ clickDownload ~ setting:", setting);
                      if (setting.authSetting["scope.writePhotosAlbum"]) {
                        uni.showToast({
                          title: "获取授权成功",
                          icon: "success",
                        });
                      } else {
                        uni.showToast({
                          title: "获取授权失败",
                          icon: "error",
                        });
                      }
                    },
                  });
                }
              },
            });
          },
          complete: () => {
            uni.hideLoading();
          },
        });
      },
    });
  } catch (error) {
    uni.hideLoading();
  }

  // #endif
};
//分享
onShareAppMessage((res) => {
  return {
    title: "有间壁纸",
    path: `/pages/preview/preview?id=${currentInfo.value._id}&type=share`,
  };
});
//分享朋友圈
onShareTimeline((res) => {
  return {
    title: "有间壁纸",
    query: `id=${currentInfo.value._id}&type=share`,
  };
});
</script>

<style lang="scss">
.previewLayout {
  width: 100%;
  height: 100vh;
  position: relative;
  swiper {
    width: 100%;
    height: 100%;
    swiper-item {
      width: 100%;
      height: 100%;
    }
    image {
      width: 100%;
      height: 100%;
      display: block;
    }
  }
  .mask {
    & > view {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      color: #fff;
    }
    .goback {
      width: 38px;
      height: 38px;
      background: rgba(0, 0, 0, 0.5);
      left: 60rpx;
      margin-left: 0;
      border-radius: 100px;
      top: 0;
      backdrop-filter: blur(10rpx);
      border: 1rpx solid rgba(255, 255, 255, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .count {
      top: 10vh;
      background: rgba(0, 0, 0, 0.3);
      font-size: 28rpx;
      padding: 8rpx 28rpx;
      border-radius: 40rpx;
      backdrop-filter: blur(10rpx);
    }
    .time {
      top: calc(10vh + 80rpx);
      font-size: 140rpx;
      font-weight: 100;
      line-height: 1em;
      text-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
    }
    .date {
      top: calc(10vh + 230rpx);
      font-size: 34rpx;
      text-shadow: 0 2rpx rgba(0, 0, 0, 0.3);
    }
    .footer {
      background: rgba(255, 255, 255, 0.8);
      bottom: 10vh;
      width: 65vw;
      height: 120rpx;
      border-radius: 120rpx;
      color: #000;
      display: flex;
      align-items: center;
      justify-content: space-around;
      box-shadow: 0 2rpx 0 rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(10rpx);
      .box {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        padding: 2rpx 12rpx;
        .text {
          font-size: 26rpx;
          color: $text-font-color-2;
        }
      }
    }
  }
  .popHeader {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .title {
      font-size: 26rpx;
      color: $text-font-color-2;
    }
    .close {
      padding: 6rpx;
    }
  }
  .infoPopup {
    background: #fff;
    padding: 30rpx;
    border-radius: 30rpx 30rpx 0 0;
    overflow: hidden;

    scroll-view {
      max-height: 60vh;
      .content {
        .row {
          display: flex;
          padding: 16rpx 0;
          font-size: 32rpx;
          line-height: 1.7em;
          .label {
            color: $text-font-color-3;
            width: 140rpx;
            text-align: right;
            font-size: 30rpx;
          }
          .value {
            color: $text-font-color-1;
            flex: 1;
            width: 0;
            text-align: left;
            font-size: 30rpx;
          }
          .rateBox {
            display: flex;
            align-items: center;
            .score {
              font-size: 26rpx;
              color: $text-font-color-3;
              margin-left: 10rpx;
            }
          }
          .tabs {
            display: flex;
            flex-wrap: wrap;
            .tab {
              border: 1rpx solid $brand-theme-color;
              color: $brand-theme-color;
              padding: 10rpx 30rpx;
              border-radius: 40rpx;
              font-size: 22rpx;
              margin-right: 10rpx;
              margin-bottom: 10rpx;
              line-height: 1em;
            }
          }
          .class {
            color: $brand-theme-color;
          }
        }
        .copyright {
          font-size: 28rpx;
          padding: 20rpx;
          background: #f6f6f6;
          color: #666;
          border-radius: 10rpx;
          margin: 20rpx 0;
          line-height: 1.6em;
        }
      }
    }
  }
  .scorePopup {
    background: #fff;
    padding: 30rpx;
    width: 70vw;
    border-radius: 30rpx;
    overflow: hidden;
    .content {
      padding: 30rpx 0;
      display: flex;
      align-items: center;
      justify-content: center;
      .text {
        color: #ffca3e;
        padding-left: 10rpx;
        width: 80rpx;
        line-height: 1em;
        text-align: right;
      }
    }
    .footer {
      padding: 10rpx 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>