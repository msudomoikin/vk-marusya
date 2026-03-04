import { describe, it, expect, vi } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import RatingBadge from '../ui/RatingBadge.vue'

describe('RatingBadge.vue', () => {


    it('Корректно отображается переданный пропс', async () => {
        const wrapper = shallowMount(RatingBadge, {
            props: { rating: 3.3 }
        })
        expect(wrapper.text()).toContain(3.3)
    })

    it('Бейдж красный, если рейтинг меньше 6', async () => {
        const wrapper = shallowMount(RatingBadge, {
            props: { rating: 3 }
        })
        expect(await wrapper.find('.badge').element.classList).toContain('badge--red')
    })

    it('Бейдж серый, если рейтинг от 6 до 7', async () => {
        const wrapper = shallowMount(RatingBadge, {
            props: { rating: 6 }
        })
        expect(await wrapper.find('.badge').element.classList).toContain('badge--gray')
    })

    it('Бейдж зеленый, если рейтинг от 7 до 8', async () => {
        const wrapper = shallowMount(RatingBadge, {
            props: { rating: 7.2 }
        })
        expect(await wrapper.find('.badge').element.classList).toContain('badge--green')
    })

    it('Бейдж золотой, если рейтинг от 8', async () => {
        const wrapper = shallowMount(RatingBadge, {
            props: { rating: 9 }
        })
        expect(await wrapper.find('.badge').element.classList).toContain('badge--gold')
    })

})

