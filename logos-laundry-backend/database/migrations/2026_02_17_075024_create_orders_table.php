<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->string('id')->primary(); // String ID like ORD-123456
            $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');
            $table->decimal('total', 12, 2);
            $table->enum('status', ['Pesanan Diterima', 'Dalam Antrian', 'Dijemput Kurir', 'Proses Cuci', 'Proses Setrika', 'Siap Diantar', 'Selesai']);
            $table->timestamp('date');
            $table->text('notes')->nullable();
            $table->decimal('paid_amount', 12, 2)->default(0);
            $table->enum('payment_status', ['Unpaid', 'Paid', 'Partial'])->default('Unpaid');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orders');
    }
};
