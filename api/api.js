import { request } from "@/utils/request";
export function apiGetBanner() {
    return request({ url: "/homeBanner" });
}

export function apiGetRandomPic() {
    return request({ url: "/randomWall" });
}

export function apiGetNotice(data = {}) {
    return request({ url: "/wallNewsList", data: data });
}

export function apiGetClassify(data = {}) {
    return request({ url: "/classify", data: data });
}
export function apiGetClassList(data = {}) {
    return request({ url: "/wallList", data: data });
}
export function apiSetupScore(data = {}) {
    return request({ url: "/setupScore", data: data });
}

export function apiWriteDownload(data = {}) {
    return request({ url: "/downloadWall", data: data });
}

export function apiGetDetailWall(data = {}) {
    return request({ url: "/detailWall", data: data });
}

export function apiGetUserInfo(data = {}) {
    return request({ url: "/userInfo", data: data });
}
export function apiGetUserWallList(data = {}) {
    return request({ url: "/userWallList", data: data });
}

export function apiGetWallNewsDetail(data = {}) {
    return request({ url: "/wallNewsDetail", data: data });
}
export function apiSearchData(data = {}) {
    return request({ url: "/searchWall", data: data });
}