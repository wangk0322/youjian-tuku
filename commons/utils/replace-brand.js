/**
 * 展示文案：咸虾米 → 有间；去除「UP主」（全局与大程序/MiniProgram 共用）
 */
export function replaceBrandText(str) {
	if (str == null) {
		return str
	}
	const s = typeof str === 'string' ? str : String(str)
	return s.split('咸虾米').join('有间').split('UP主').join('')
}
