// TOGGLER JS //
$(document).ready(function () {
  $("#loader").hide();

  $(document).on("click", ".toggle-sidebar-btn", function () {
    $("body").toggleClass("toggle-sidebar");
  });
});

// DASHBOARD GRAPH JS //
const labels = [
  '1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr',
  '6 Apr', '7 Apr', '8 Apr', '9 Apr', '10 Apr',
  '11 Apr', '12 Apr', '13 Apr', '14 Apr', '15 Apr',
  '16 Apr', '17 Apr', '18 Apr', '19 Apr', '20 Apr',
  '21 Apr', '22 Apr', '23 Apr', '24 Apr', '25 Apr',
  '26 Apr', '27 Apr', '28 Apr', '29 Apr', '30 Apr'
];

const customSteps = ['0', '100', '200', '300', '500', '1000', '2000', '3000', '4000', '5000', '10000'];

const rawData = [
  500, 800, 600, 900, 750, 1000, 850, 950, 1000,
  1100, 1200, 1250, 1300, 1350, 1400, 1450, 150,
  1600, 1650, 1700, 1800, 1850, 1900, 1950, 2000,
  2100, 2200, 2300, 2400, 2500
]; // ✅ Now 30 values

function mapToStepIndex(value) {
  for (let i = 0; i < customSteps.length; i++) {
    if (value <= Number(customSteps[i])) return i;
  }
  return customSteps.length - 1;
}

const mappedData = rawData.map(mapToStepIndex);

function createChart(canvasId) {
  const ctx = document.getElementById(canvasId).getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, 'rgba(0, 200, 83, 0.4)');
  gradient.addColorStop(1, 'rgba(0, 200, 83, 0)');

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Revenue',
        data: mappedData,
        fill: true,
        backgroundColor: gradient,
        borderColor: '#00C853',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 0
      }]
    },
    options: {
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `Revenue: ${customSteps[context.raw]}`;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'category',
          labels: customSteps,
          reverse: true,
          ticks: {
            color: '#555',
            font: { size: 12 }
          },
          grid: { color: '#eee' }
        },
        x: {
          grid: { display: false },
          ticks: {
            color: '#555',
            font: { size: 12 }
          }
        }
      }
    }
  });
}

createChart('myChart1');
createChart('myChart2');

// DATA TABLE JS//

$(document).ready(function () {
    const table = $('#example').DataTable({
        paging: false,          // Disable pagination
        lengthChange: false,    // Hide "Show entries" dropdown
        info: false,            // Hide "Showing X of Y entries" text
        dom: '<"table-responsive"t>', // Only show the table, no info or pagination
    });

    // Custom Search
    $('#tableSearch').on('keyup', function () {
        table.search(this.value).draw();
    });
});