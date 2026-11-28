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
export type UserProgress = {
    missionOutputDTO: GamificationTarget,
    currentScore: number,
    progressPercentage: number
}
export type UserProgressCardProp = {
    item: UserProgress
}