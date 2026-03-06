{{-- ✅ OPTIMASI: Partial untuk action buttons cashback --}}
<div class="btn-group" role="group">
    <button type="button" class="btn btn-primary btn-sm" onclick="showDetailModal({{$cashback->cashback_id}})">
        <i class="fa fa-eye"></i>
    </button>
    <a href="{{ route('cashback.delete', $cashback->cashback_id) }}" class="btn btn-danger btn-sm">
        <i class="fas fa-trash"></i>
    </a>
    @role('admin')
    <a href="{{ route('cashback.aproved', $cashback->cashback_id) }}" class="btn btn-success btn-sm">
        <i class="fas fa-check"></i>
    </a>
    <a href="{{ route('cashback.reject', $cashback->cashback_id) }}" class="btn btn-danger btn-sm">
        <i class="fas fa-times"></i>
    </a>
    @endrole
    <button title="bukti cashback" class="btn {{$cashback->cashback_file ? 'btn-success' : 'btn-secondary'}} btn-icon-split btn-sm" type="button" onClick="uploadCashback('{{$cashback->cashback_id}}', '{{$cashback->cashback_file}}')">
        <span class="icon text-white-50">
            <i class="fas fa-arrow-up"></i>
        </span>
    </button>
    <button type="button" class="btn btn-warning btn-sm" onclick="showEditModal({{$cashback->cashback_id}})" title="Edit Cashback">
        <i class="fa fa-edit"></i>
    </button>
</div>
