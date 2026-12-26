using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using SimuladorDePréstamosBanarios.Models;

namespace SimuladorDePréstamosBanarios.Pages
{
    public class IndexModel : PageModel
    {
        [BindProperty]
        public string? Cliente { get; set; }

        [BindProperty]
        public decimal? MontoPrestamo { get; set; }

        [BindProperty]
        public decimal? TasaInteres { get; set; }

        [BindProperty]
        public int? NumeroCuotas { get; set; }

        public List<Cuota> Cronograma { get; private set; } = new();

        public string? MensajeError { get; private set; }

        public void OnGet()
        {
        }

        public IActionResult OnPost()
        {
            if (string.IsNullOrWhiteSpace(Cliente))
            {
                MensajeError = "Debe ingresar el nombre del cliente.";
                return Page();
            }

            if (!MontoPrestamo.HasValue || MontoPrestamo.Value <= 0)
            {
                MensajeError = "El monto del préstamo debe ser mayor que 0.";
                return Page();
            }

            if (!TasaInteres.HasValue || TasaInteres.Value < 0)
            {
                MensajeError = "La tasa de interés debe ser mayor o igual a 0.";
                return Page();
            }

            if (!NumeroCuotas.HasValue || NumeroCuotas.Value <= 0)
            {
                MensajeError = "El número de cuotas debe ser mayor que 0.";
                return Page();
            }

            if (!ModelState.IsValid)
            {
                MensajeError = "Verifique que los datos ingresados tengan un formato válido.";
                return Page();
            }

            decimal p = MontoPrestamo.Value;
            int n = NumeroCuotas.Value;
            decimal i = TasaInteres.Value / 100m;

            decimal cuotaFija;
            if (i > 0)
            {
                double iDouble = (double)i;
                double denom = 1.0 - Math.Pow(1.0 + iDouble, -n);
                if (denom <= 0.0)
                {
                    cuotaFija = Math.Round(p / n, 2);
                }
                else
                {
                    double cuotaDouble = (double)p * iDouble / denom;
                    cuotaFija = cuotaDouble >= (double)decimal.MaxValue
                        ? Math.Round(p * i, 2)
                        : Math.Round((decimal)cuotaDouble, 2);
                }
            }
            else
            {
                cuotaFija = Math.Round(p / n, 2);
            }

            decimal saldoPendiente = p;
            for (int k = 1; k <= n; k++)
            {
                decimal interes = Math.Round(saldoPendiente * i, 2);
                decimal capitalPagado;
                decimal totalCuota;

                // Ajuste en la última cuota para evitar residuos por redondeo
                if (k == n)
                {
                    capitalPagado = saldoPendiente;
                    totalCuota = capitalPagado + interes;
                    saldoPendiente = 0m;
                }
                else
                {
                    capitalPagado = cuotaFija - interes;
                    totalCuota = cuotaFija;
                    saldoPendiente -= capitalPagado;
                }

                Cronograma.Add(new Cuota
                {
                    Numero = k,
                    CapitalPagado = capitalPagado,
                    Interes = interes,
                    TotalCuota = totalCuota,
                    CapitalPendiente = saldoPendiente,
                    Fecha = DateTime.Today.AddMonths(k)
                });
            }

            return Page();
        }
    }
}
