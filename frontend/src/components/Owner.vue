<template>
    <div class="admin-intro">
        <h3>Admin Panel</h3>
        <p>Ulogovani ste kao {{ user.email }}</p>
    </div>
    <div class="admin-content">
        <div class="product-list">
            <h3>Lista Svih Proizvoda</h3>
            <a-list item-layout="vertical" size="large" :pagination="{ pageSize: 10 }" :data-source="productItems">
                <template #renderItem="{ item }">
                    <a-list-item :key="item.id">
                        <template #actions>
                            <div class="product-info">
                                <p>Cena: {{ item.price }}RSD</p>
                                <p v-if="item.totalQuantity > 0">Na lageru: {{ item.totalQuantity }}</p>
                                <p v-else>Proizvod nije na lageru</p>
                                <p>Ukupno prodato: {{ item.totalSold }}</p>
                                <p>Ukupno prodato u RSD: {{ item.totalSold * item.price }}</p>
                                <p>Kategorija: {{ item.category }}</p>

                                <div class="product-actions">
                                    <a-button class="add-product" @click="adjustStock(item, 'add')">Dodaj Proizvod</a-button>
                                    <a-button class="remove-product" danger :disabled="item.totalQuantity === 0" @click="adjustStock(item, 'remove')">Ukloni
                                        Proizvod</a-button>
                                </div>

                            </div>

                        </template>
                        <a-list-item-meta :description="item.description">
                            <template #title>
                                {{ item.name }}
                            </template>

                        </a-list-item-meta>
                    </a-list-item>
                </template>
            </a-list>
        </div>
        <div class="product-stats">
            <h3>Statistika Magacina</h3>
            <p>Ukupno proizvoda: {{ productItems.length }}</p>
            <p>Ukupno proizvoda na lageru: {{ productItems.filter(product => product.totalQuantity > 0).length }}</p>
            <p>Ukupno proizvoda van lagera: {{ productItems.filter(product => product.totalQuantity === 0).length }}</p>
        </div>
        <div class="products-history">
            <h3>Istorija nabavke/prodaje proizvoda</h3>
            <div class="products">
                <div v-for="productItemHistory in productItemsHistory" :key="productItemHistory.id" :class="{ 'item-sold': productItemHistory.buyer }"
                    class="product-history">
                    <p style="width: 33%">{{ productItemHistory.productName }}</p>
                    <p style="width: 33%">{{ productItemHistory.price }}RSD</p>
                    <p style="width: 33%" v-if="productItemHistory.buyer">{{ productItemHistory.buyer }}</p>
                    <p style="width: 33%" v-else>Nabavka</p>
                </div>
            </div>
        </div>
        <div class="finances">
            <h3>Finansije</h3>
            <div class="finances-profit">
                <p>Prihod: {{ totalProfits }} RSD</p>
            </div>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue';
import { getAllProducts, updateProduct, getProductsHistory, getTotalProfits } from '../services/productService';

export default defineComponent({
    data() {
        return {
            user: JSON.parse(localStorage.getItem('user')),
            productItems: [],
            productItemsHistory: [],
            totalProfits: 0,
        }
    },
    mounted() {
        this.getProducts()
    },
    methods: {
        async getProducts() {
            const products = await getAllProducts()
            const productsHistory = await getProductsHistory()
            const totalProfits = await getTotalProfits()
            this.productItems = products;
            this.productItemsHistory = productsHistory;
            this.totalProfits = totalProfits.total;
        },

        async adjustStock(product, action) {
            try {
                const updated = await updateProduct(product.id, action)
                Object.assign(product, updated)
                this.$message.success('Stanje zaliha je ažurirano.')
            } catch {
                this.$message.error('Promena zaliha nije uspela.')
                return
            }
            this.productItemsHistory = await getProductsHistory()
        }
    }
})
</script>
<style scoped>
.product-info {
    text-align: left;
}

.admin-content {
    display: flex;
    justify-content: space-between;
}

.product-list {
    width: 25%;
    padding: 16px 24px;
}

.product-stats {
    display: flex;
    flex-direction: column;
    width: 25%;
    margin-left: 36px;
    padding: 16px 24px;
}

.admin-intro {
    margin: 16px 24px;
}

.product-actions {
    display: flex;
}

.add-product {
    margin-right: 8px;
}

.remove-product {
    margin-left: 8px;
}

h1 {
    margin: 0
}

.product-history {
    display: flex;
    justify-content: space-between;
    margin: 8px 0;
}

.products-history {
    width: 25%;
    padding: 16px 24px;
}

.product-history p {
    margin: 0;
}

.finances {
    width: 25%;
    padding: 16px 24px;
}

.item-sold {
    color: green;
}
</style>
