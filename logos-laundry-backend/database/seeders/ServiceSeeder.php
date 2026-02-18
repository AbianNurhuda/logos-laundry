<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // 1. Categories
        $kiloanId = \DB::table('service_categories')->insertGetId([
            'name' => 'Cuci Kiloan',
            'slug' => 'cuci-kiloan',
            'icon' => 'Scale',
            'created_at' => now(), 'updated_at' => now()
        ]);

        $satuanId = \DB::table('service_categories')->insertGetId([
            'name' => 'Cuci Satuan',
            'slug' => 'cuci-satuan',
            'icon' => 'Shirt',
            'created_at' => now(), 'updated_at' => now()
        ]);

        $expressId = \DB::table('service_categories')->insertGetId([
            'name' => 'Layanan Express',
            'slug' => 'layanan-express',
            'icon' => 'Zap',
            'created_at' => now(), 'updated_at' => now()
        ]);

        // 2. Services
        $services = [
            // Kiloan
            ['category_id' => $kiloanId, 'name' => 'Cuci Komplit (Cuci + Gosok)', 'price' => 7000, 'unit' => '/kg', 'description' => 'Cuci bersih, kering, dan setrika rapi.'],
            ['category_id' => $kiloanId, 'name' => 'Cuci Kering (Tanpa Gosok)', 'price' => 5000, 'unit' => '/kg', 'description' => 'Cuci bersih dan kering saja.'],
            ['category_id' => $kiloanId, 'name' => 'Setrika Saja', 'price' => 4500, 'unit' => '/kg', 'description' => 'Jasa setrika uap rapi.'],

            // Satuan
            ['category_id' => $satuanId, 'name' => 'Bed Cover (Besar)', 'price' => 25000, 'unit' => '/pcs', 'description' => 'Cuci deep clean bed cover ukuran King/Queen.'],
            ['category_id' => $satuanId, 'name' => 'Bed Cover (Kecil)', 'price' => 20000, 'unit' => '/pcs', 'description' => 'Cuci deep clean bed cover ukuran Single.'],
            ['category_id' => $satuanId, 'name' => 'Boneka (Besar)', 'price' => 20000, 'unit' => '/pcs', 'description' => 'Cuci boneka ukuran > 50cm.'],
            ['category_id' => $satuanId, 'name' => 'Jas / Blazer', 'price' => 15000, 'unit' => '/pcs', 'description' => 'Dry cleaning jas atau blazer.'],
            ['category_id' => $satuanId, 'name' => 'Sepatu', 'price' => 25000, 'unit' => '/pasang', 'description' => 'Deep clean sepatu segala bahan.'],

            // Express
            ['category_id' => $expressId, 'name' => 'Express 5 Jam', 'price' => 15000, 'unit' => '/kg', 'description' => 'Selesai dalam 5 jam.'],
            ['category_id' => $expressId, 'name' => 'Express 1 Hari', 'price' => 10000, 'unit' => '/kg', 'description' => 'Selesai besok hari.'],
        ];

        foreach ($services as $service) {
            \DB::table('services')->insert(array_merge($service, ['created_at' => now(), 'updated_at' => now()]));
        }
    }
}
