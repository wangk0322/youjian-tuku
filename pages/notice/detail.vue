<template>
	<view class="noticeLayout">
		<view class="title">
			<view class="tag" v-if="detail.select">
				<uni-tag inverted text="置顶" type="error" />
			</view>
			<view class="font">{{replaceBrandText(detail.title)}}</view>			
		</view>
		
		<view class="info">
			<view class="item">{{replaceBrandText(detail.author)}}</view>					
			<view class="item">
				<uni-dateformat :date="detail.publish_date" format="yyyy-MM-dd hh:mm:ss"></uni-dateformat>
			</view>	
		</view>
		
		
		<view class="content">		
			<!-- <rich-text :nodes="replaceBrandText(detail.content)"></rich-text> -->
			<image src="/static/images/code.jpg" mode="aspectFill" style="width: 258px;height: 258px;"></image>
		</view>
		
		<view class="count">
			阅读 {{replaceBrandText(detail.view_count)}}	
		</view>
	</view>
</template>

<script setup>
// import {apiNoticeDetail} from "@/api/apis.js"
import { ref } from "vue";
import {onLoad} from "@dcloudio/uni-app"
import { apiGetWallNewsDetail } from "@/api/api.js";
const detail = ref({})
onLoad((e)=>{
	apiGetWallNewsDetail({id:e.id}).then(res=>{
		detail.value = res.data
	})
})

</script>

<style lang="scss" scoped>
.noticeLayout{
	padding:30rpx;
		.title{
			font-size: 40rpx;
			color:#111;
			line-height: 1.6em;
			padding-bottom:30rpx;
			display: flex;
			.tag{
				transform: scale(0.8);
				transform-origin: left center;
				flex-shrink: 0;	
			}
			.font{
				padding-left:6rpx;
			}
		}
		.info{
			display: flex;
			align-items: center;
			color:#999;
			font-size: 28rpx;
			.item{
				padding-right: 20rpx;
			}
		}
		.content{
			padding:50rpx 0;
		}
		.count{
			color:#999;
			font-size: 28rpx;
		}
}
</style>
