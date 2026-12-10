# Diffusietijd t = x^2 / (2D) (1D, rms), zoals OpenStax College Physics 2e 12.7 (glucose ~21 h per cm).
D_glucose = 6.7e-10  # m2/s, OpenStax tabel 12.2 (glucose in water, 20 C)
for naam, x in [("1 cm", 0.01), ("glas 6 cm", 0.06), ("cel 20 um", 20e-6)]:
    t = x**2 / (2 * D_glucose)
    print(f"{naam}: {t:.3g} s = {t/3600:.3g} h = {t/86400:.3g} d")
