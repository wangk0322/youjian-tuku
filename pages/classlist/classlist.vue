<template>
  <view class="classlistLayout">
    <view class="loadingLayout" v-if="!classList.length && !loading">
      <uni-load-more status="loading"></uni-load-more>
    </view>
    <view class="content">
      <navigator
        :url="`/pages/preview/preview?id=${item._id}`"
        v-for="item in classList"
        :key="item._id"
        class="item"
      >
        <image :src="item.smallPicurl" mode="aspectFill" />
      </navigator>
    </view>
    <view class="loadingLayout" v-if="classList.length || loading">
      <uni-load-more :status="loading ? 'noMore' : 'loading'"></uni-load-more>
    </view>
    <view class="safe-area-inset-bottom"></view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import {
  onLoad,
  onReachBottom,
  onUnload,
  onShareAppMessage,
  onShareTimeline,
} from "@dcloudio/uni-app";
import { apiGetClassList ,apiGetUserWallList} from "@/api/api.js";
import { getoHome } from "@/utils/common.js";
const classList = ref([]);
const loading = ref(false);
const params = ref(null);
const queryParams = {
  pageNum: 1,
  pageSize: 12,
};
let pageName;
const getClassList = async () => {
  let res;
  if (queryParams.type) {
    res = await apiGetUserWallList({
      ...queryParams,
    });
  } else {
    res = await apiGetClassList({
      ...queryParams,
    });
  }
  if (queryParams.pageSize > res.data.length) {
    loading.value = true;
  }
  classList.value = [...classList.value, ...res.data];
  uni.setStorageSync("storageClassList", classList.value);
};
onLoad((options) => {
  // if(!options.id){
  //   getoHome();
  //   return;
  // }
  if (options.type) {
    queryParams.type = options.type;
  }
  if (options.id) {
    queryParams.classid = options.id;
  }
  params.value = options.id;
  getClassList();
  pageName = options.name;
  uni.setNavigationBarTitle({
    title: options.name,
  });
});
onReachBottom(() => {
  if (loading.value) return;
  queryParams.pageNum++;
  getClassList();
});
onUnload(() => {
  uni.removeStorageSync("storageClassList");
});
//分享
onShareAppMessage((res) => {
  return {
    title: "有间壁纸-" + pageName,
    path: `/pages/classlist/classlist?id=${params.value}&name=${pageName}`,
  };
});
//分享朋友圈
onShareTimeline((res) => {
  return {
    title: "有间壁纸-" + pageName,
    query: `id=${params.value}&name=${pageName}`,
  };
});
</script>

<style lang="scss">
.classlistLayout {
  .content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 5rpx;
    padding: 5rpx;
    .item {
      height: 440rpx;
      image {
        width: 100%;
        height: 100%;
        // border-radius: 10rpx;
        display: block;
      }
    }
  }
}
</style>