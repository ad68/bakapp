export type GamificationTarget = {
    id: number,
    code: string,
    title: string,
    description: string,
    operation: string,
    targetCount: number,
    rewardType: string,
    rewardValue: number
}
export type GamificationTargetsCardProp = {
    item: GamificationTarget
}