<template>
  <view class="classifyLayout pageBg">
    <custom-nav-bar title="分类"></custom-nav-bar>
    <view class="classify">
      <theme-item
        v-for="item in classifyList"
        :key="item._id"
        :item="item"
      ></theme-item>
      <!-- <theme-item is-more></theme-item> -->
    </view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import { apiGetClassify } from "@/api/api.js";
const classifyList = ref([]);
const getClassify = async () => {
  let res = await apiGetClassify({ page: 1, pageSize: 15 });
  classifyList.value = res.data;
};
getClassify();
//分享
onShareAppMessage((res) => {
  return {
    title: "有间壁纸精选分类",
    path: `/pages/index/index`,
  };
});

//分享朋友圈
onShareTimeline((res) => {
  return {
    title: "有间壁纸精选分类",
    path: `/pages/index/index`,
  };
});
</script>

<style lang="scss">
.classifyLayout {
  .classify {
    padding: 30rpx;
    display: grid;
    gap: 15rpx;
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>