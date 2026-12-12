<template>
    <div class="customer-content">
        <div class="top-search">
            <a-input-search v-model:value="searchValue" placeholder="Pretraži proizvod" enter-button
                @search="searchProducts" />

            <a-dropdown :trigger="['click']" class="item-dropdown">
                <a class="ant-dropdown-link" @click.prevent>
                    Sortiraj po ceni
                    <DownOutlined />
                </a>
                <template #overlay>
                    <a-menu>
                        <a-menu-item key="0" @click="priceDownSort">
                            <span>Cena rastuće</span>
                        </a-menu-item>
                        <a-menu-item key="1" @click="priceUpSort">
                            <span>Cena opadajuće</span>
                        </a-menu-item>
                    </a-menu>
                </template>
            </a-dropdown>

            <a-dropdown :trigger="['click']" class="item-dropdown">
                <a class="ant-dropdown-link" @click.prevent>
                    <span v-if="selectedCategory === 'all-categories'">Odaberi Kategoriju</span>
                    <span v-else>{{ selectedCategory }}</span>
                    <DownOutlined />
                </a>
                <template #overlay>
                    <a-menu>
                        <a-menu-item>
                            <span @click="getByCategory('all-categories')">Sve Kategorije</span>
                        </a-menu-item>
                        <a-divider style="margin: 8px 0"/>
                        <a-menu-item v-for="(category, index) in categories" :key="index" @click="getByCategory(category)">
                            <span>{{ category }}</span>
                        </a-menu-item>
                    </a-menu>
                </template>
            </a-dropdown>
        </div>
        <a-list item-layout="vertical" size="large" :pagination="{ pageSize: 10 }" :data-source="productItems">
            <template #renderItem="{ item }">
                <a-list-item :key="item.id">
                    <template #actions>
                        <div class="product-info">
                            <p>Cena: {{ item.price }}RSD</p>
                            <p v-if="item.totalQuantity > 0">Na lageru: {{ item.totalQuantity }}</p>
                            <p v-else>Proizvod nije na lageru</p>
                            <p>Kategorija: {{ item.category }}</p>
                        </div>

                        <a-button :disabled="item.totalQuantity === 0" @click="buyProduct(item)">Kupi proizvod</a-button>
                    </template>
                    <template #extra>
                        <img style="max-width: 100px" width="272" :alt="item.name" :src="item.image" />
                    </template>
                    <a-list-item-meta :description="item.description">
                        <template #title>
                            {{ item.name }}
                        </template>

                    </a-list-item-meta>
                </a-list-item>
                <a-divider />
            </template>
        </a-list>
    </div>
</template>

<script>
import { defineComponent } from 'vue';
import { getAllProducts, updateProduct, searchProducts, sortByMostExpensive, sortByLeastExpensive, getAllCategories, getByCategory } from '../services/productService';
import { Divider, Dropdown, Menu, MenuItem } from 'ant-design-vue';
import { DownOutlined } from '@ant-design/icons-vue';

export default defineComponent({
    components: {
        ADivider: Divider,
        ADropdown: Dropdown,
        AMenu: Menu,
        AMenuItem: MenuItem,
        DownOutlined
    },

    data() {
        return {
            productItems: [],
            categories: [],
            searchValue: "",
            selectedCategory: "all-categories",
        }
    },
    mounted() {
        this.getProducts()
    },
    methods: {
        async getProducts() {
            const products = await getAllProducts()
            const categories = await getAllCategories()
            this.categories = categories
            this.productItems = products;
        },

        async buyProduct(product) {
            try {
                const updated = await updateProduct(product.id, 'buy')
                Object.assign(product, updated)
                this.$message.success('Uspešno ste naručili proizvod')
            } catch {
                this.$message.error('Kupovina nije uspela.')
            }
        },

        async searchProducts(query) {
            const searchedProducts = await searchProducts(query)
            this.productItems = searchedProducts
        },

        async priceUpSort() {
            const sortProducts = await sortByMostExpensive()
            this.productItems = sortProducts
        },

        async priceDownSort() {
            const sortProducts = await sortByLeastExpensive()
            this.productItems = sortProducts
        },

        async getByCategory(category) {
            const products = await getByCategory(category)
            this.productItems = products
            this.selectedCategory = category
        }
    }
})
</script>
<style scoped>
.item-dropdown {
    margin-left: 15px;
    white-space: nowrap;
}

.customer-content {
    padding: 0 24px;
}

.product-info {
    text-align: left;
}

.top-search {
    display: flex;
    align-items: center;
}
</style>
