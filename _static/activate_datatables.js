// Copyright (c) 2023 Varun Sharma
//
// SPDX-License-Identifier: MIT

$(document).ready( function () {
    $.extend( $.fn.dataTable.defaults,
        {
            "paging": false,
            "info": false,
            "searching": true
        },
    );

    $(`table.sphinx-datatable`).filter(':not(.dataTable)').DataTable(
        {},
    );
} );