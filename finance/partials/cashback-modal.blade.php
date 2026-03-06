{{-- ✅ OPTIMASI: Partial untuk modal detail cashback (lazy loading) --}}
<div class="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <center>
                    <h5 class="modal-title font-weight-bold text-primary">Detail Cashback</h5>
                </center>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="row">
                    <div class="col-4">
                        <strong>Tanggal Pengajuan:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->tgl_pengajuan ? $cashback->tgl_pengajuan->format('d F Y') : '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Nama:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->user->name ?? '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Bank:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->user->bank ?? '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Rekening:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->user->rekening ?? '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Cabang:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->user->address ?? '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Keterangan:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->keterangan ?? '-' }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Nominal:</strong>
                    </div>
                    <div class="col-8">
                        {{ number_format($cashback->nominal) }}
                    </div>
                </div>
                <div class="row">
                    <div class="col-4">
                        <strong>Jenis Pengajuan:</strong>
                    </div>
                    <div class="col-8">
                        {{ $cashback->jenis_pengajuan }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
