import * as React from "react";
import { useState } from "react";
import { NavRobuxIcon } from "./nav-icons";

interface MisTransaccionesProps {
  username: string;
  balance: number;
  onBack: () => void;
  onBuyRobux: () => void;
}

export function MisTransacciones({ username, balance, onBack, onBuyRobux }: MisTransaccionesProps) {
  const [selectedType, setSelectedType] = useState<string>("Resumen");
  const [typeOpen, setTypeOpen] = useState<boolean>(false);

  const [selectedDate, setSelectedDate] = useState<string>("Últimos 30 días");
  const [dateOpen, setDateOpen] = useState<boolean>(false);

  return (
    <main
      className="container-main content-no-ads touch relative w-full bg-white font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] text-[#202227] antialiased"
      id="container-main"
      tabIndex={-1}
      suppressHydrationWarning
    >
      <div className="alert-container">
        <noscript>
          <div>
            <div className="alert-info" role="alert">
              Please enable Javascript to use all the features on this site.
            </div>
          </div>
        </noscript>
        <div id="account-security-prompt-container" />
      </div>

      <div id="prompts-orchestrator" />

      <div className="content mx-auto w-full max-w-[1200px] pt-[24px]" id="content">
        <div id="transactions-web-app" className="w-full">
          <div className="user-transactions-container w-full">
            {/* Header section */}
            <div className="container-header my-[3px] mb-[6px]">
              <h1 className="py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[32px] font-[800] leading-[44.8px] text-[#202227]">
                Mis transacciones
              </h1>
              <div className="transactions-title-with-input pb-[5px]">
                <a
                  href={`https://www.roblox.com/users/profile`}
                  onClick={(e) => e.preventDefault()}
                  className="block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227] transition-colors hover:underline"
                >
                  {username || "fadiaan_saip"}
                </a>
                <div className="balance-label icon-robux-container mt-[4px] flex flex-row items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                    Mi saldo:{" "}
                    <NavRobuxIcon className="inline-block size-[20px] shrink-0 text-[#202227]" />
                    <span>{balance.toLocaleString()}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onBuyRobux}
                    className="btn-growth-md btn-more flex h-[36px] w-[134px] shrink-0 items-center justify-center rounded-[8px] border border-transparent bg-[#335fff] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[16px] text-white antialiased transition-colors hover:bg-[#284cd1]"
                  >
                    Comprar Robux
                  </button>
                </div>
              </div>
            </div>

            {/* Dropdown Filters */}
            <div className="dropdown-container container-header my-[3px] mb-[6px] flex flex-wrap gap-4 pt-2">
              {/* Type Selection */}
              <div className="transaction-type-dropdown dropdown-btn relative w-[250px]">
                <label
                  id="type-selection-label"
                  htmlFor="type-selection"
                  className="font-caption-header text block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[12px] font-medium text-[#494D5A]"
                >
                  Tipo de transacción
                </label>
                <div className="input-group-btn dropdown btn-group relative w-full">
                  <button
                    id="type-selection"
                    role="button"
                    aria-haspopup="true"
                    aria-expanded={typeOpen}
                    type="button"
                    onClick={() => setTypeOpen((prev) => !prev)}
                    className="input-dropdown-btn dropdown-toggle btn btn-default flex h-[38px] w-full items-center justify-between rounded-[8px] border border-[#494D5A] bg-white px-[12px] py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased outline-none transition-colors hover:border-[#202227]"
                  >
                    <span className="rbx-selection-label truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased">
                      {selectedType}
                    </span>
                    <span className="icon-down-16x16 ml-1 flex shrink-0 items-center">
                      <svg
                        className={`size-4 text-[#6A6F81] transition-transform ${typeOpen ? "rotate-180" : ""}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  {typeOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setTypeOpen(false)} />
                      <ul
                        role="menu"
                        className="dropdown-menu absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-[4px] bg-[#f7f7f8] py-0 shadow-[0_0_8px_0_rgba(0,0,0,0.1)]"
                        aria-labelledby="type-selection"
                      >
                        {["Resumen", "Compras", "Transferencias de Robux"].map((option) => (
                          <li
                            key={option}
                            role="presentation"
                            className={`w-full ${selectedType === option ? "active bg-[rgba(0,0,0,0.1)]" : ""}`}
                          >
                            <a
                              role="menuitem"
                              tabIndex={-1}
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedType(option);
                                setTypeOpen(false);
                              }}
                              className="block w-full px-[12px] py-[10px] text-[14px] font-medium text-[#494D5A] transition-colors hover:bg-[rgba(0,0,0,0.05)]"
                            >
                              {option}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>

              {/* Date Range Selection */}
              <div className="transaction-date-dropdown dropdown-btn relative w-[200px]">
                <label
                  id="date-selection-label"
                  htmlFor="date-selection"
                  className="font-caption-header text block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[12px] font-medium text-[#494D5A]"
                >
                  Rango de fecha
                </label>
                <div className="input-group-btn dropdown btn-group relative w-full">
                  <button
                    id="date-selection"
                    role="button"
                    aria-haspopup="true"
                    aria-expanded={dateOpen}
                    type="button"
                    onClick={() => setDateOpen((prev) => !prev)}
                    className="input-dropdown-btn dropdown-toggle btn btn-default flex h-[38px] w-full items-center justify-between rounded-[8px] border border-[#494D5A] bg-white px-[12px] py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased outline-none transition-colors hover:border-[#202227]"
                  >
                    <span className="rbx-selection-label truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased">
                      {selectedDate}
                    </span>
                    <span className="icon-down-16x16 ml-1 flex shrink-0 items-center">
                      <svg
                        className={`size-4 text-[#6A6F81] transition-transform ${dateOpen ? "rotate-180" : ""}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  {dateOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDateOpen(false)} />
                      <ul
                        role="menu"
                        className="dropdown-menu absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-[4px] bg-[#f7f7f8] py-0 shadow-[0_0_8px_0_rgba(0,0,0,0.1)]"
                        aria-labelledby="date-selection"
                      >
                        {["Día anterior", "Últimos 7 días", "Últimos 30 días", "El año pasado"].map(
                          (option) => (
                            <li
                              key={option}
                              role="presentation"
                              className={`w-full ${selectedDate === option ? "active bg-[rgba(0,0,0,0.1)]" : ""}`}
                            >
                              <a
                                role="menuitem"
                                tabIndex={-1}
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setSelectedDate(option);
                                  setDateOpen(false);
                                }}
                                className="block w-full px-[12px] py-[10px] text-[14px] font-medium text-[#494D5A] transition-colors hover:bg-[rgba(0,0,0,0.05)]"
                              >
                                {option}
                              </a>
                            </li>
                          ),
                        )}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            {selectedType === "Resumen" ? (
              <div className="summary mt-6 w-full overflow-x-auto">
                <table className="table summary w-full border-collapse bg-white text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif]">
                  <thead>
                    <tr>
                      <th colSpan={2} className="p-[5px] text-left">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          Resumen
                        </h2>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* ROBUS ENTRANTES */}
                    <tr className="border-b border-[#bcbec8]">
                      <th className="incoming-robux-label p-[9px] text-[16px] font-bold text-[#202227]">
                        Robux entrantes
                      </th>
                      <th className="amount p-[9px] text-right text-[16px] font-bold text-[#202227]">
                        Monto
                      </th>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-medium text-[#202227]">
                        Transferencias de Robux recibidas
                        <button
                          type="button"
                          onClick={() => setSelectedType("Transferencias de Robux")}
                          className="btn-link summary-view-details ml-[8px] inline-block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[11px] font-medium text-[#428bca] hover:underline"
                        >
                          Ver todo
                        </button>
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-right text-[16px] font-medium text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>10</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label font-bold p-[9px] text-[16px] font-bold text-[#202227]">
                        Total
                      </td>
                      <td className="amount icon-robux-container font-bold p-[9px] text-right text-[16px] font-bold text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>10</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-pending-text text-disabled p-[9px] text-[16px] font-normal text-[#bcbec8]">
                        Robux pendientes
                      </td>
                      <td className="amount icon-robux-container text-disabled p-[9px] text-right text-[16px] font-normal text-[#bcbec8]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#bcbec8]" />
                          <span>0</span>
                        </span>
                      </td>
                    </tr>

                    {/* SPACER ROW */}
                    <tr className="h-6">
                      <td colSpan={2} />
                    </tr>

                    {/* ROBUX SALIENTES */}
                    <tr className="border-b border-[#bcbec8]">
                      <th className="outgoing-robux-label p-[9px] text-[16px] font-bold text-[#202227]">
                        Robux salientes
                      </th>
                      <th className="amount p-[9px] text-right text-[16px] font-bold text-[#202227]">
                        Monto
                      </th>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-medium text-[#202227]">
                        Compras
                        <button
                          type="button"
                          onClick={() => setSelectedType("Compras")}
                          className="btn-link summary-view-details ml-[8px] inline-block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[11px] font-medium text-[#428bca] hover:underline"
                        >
                          Ver todo
                        </button>
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-right text-[16px] font-medium text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>0</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-medium text-[#202227]">
                        Transferencias de Robux enviadas
                        <button
                          type="button"
                          onClick={() => setSelectedType("Transferencias de Robux")}
                          className="btn-link summary-view-details ml-[8px] inline-block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[11px] font-medium text-[#428bca] hover:underline"
                        >
                          Ver todo
                        </button>
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-right text-[16px] font-medium text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <span>-</span>
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>10</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label font-bold p-[9px] text-[16px] font-bold text-[#202227]">
                        Total
                      </td>
                      <td className="amount icon-robux-container font-bold p-[9px] text-right text-[16px] font-bold text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-end gap-1">
                          <span>-</span>
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>10</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              /* Detail Table for Compras or Transferencias */
              <div className="summary mt-6 w-full overflow-x-auto">
                <table className="table summary w-full border-collapse bg-white text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif]">
                  <thead>
                    <tr>
                      <th colSpan={3} className="p-[5px] text-left">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          {selectedType}
                        </h2>
                      </th>
                    </tr>
                    <tr className="border-b border-[#bcbec8]">
                      <th className="p-[9px] text-[16px] font-bold text-[#202227]">Fecha</th>
                      <th className="p-[9px] text-[16px] font-bold text-[#202227]">Descripción</th>
                      <th className="p-[9px] text-right text-[16px] font-bold text-[#202227]">
                        Monto
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedType === "Transferencias de Robux" ? (
                      <>
                        <tr className="border-b border-[#f0f0f2]">
                          <td className="p-[9px] text-[14px] text-[#494D5A]">Hace 2 días</td>
                          <td className="p-[9px] text-[14px] font-medium text-[#202227]">
                            Transferencia recibida de Roblox
                          </td>
                          <td className="p-[9px] text-right text-[14px] font-medium text-[#202227]">
                            <span className="inline-flex items-center justify-end gap-1 text-[#2e7d32]">
                              <span>+</span>
                              <NavRobuxIcon className="size-[14px] shrink-0 text-[#2e7d32]" />
                              <span>10</span>
                            </span>
                          </td>
                        </tr>
                        <tr className="border-b border-[#f0f0f2]">
                          <td className="p-[9px] text-[14px] text-[#494D5A]">Hace 5 días</td>
                          <td className="p-[9px] text-[14px] font-medium text-[#202227]">
                            Transferencia enviada a fadiaan_saip
                          </td>
                          <td className="p-[9px] text-right text-[14px] font-medium text-[#202227]">
                            <span className="inline-flex items-center justify-end gap-1 text-[#c62828]">
                              <span>-</span>
                              <NavRobuxIcon className="size-[14px] shrink-0 text-[#c62828]" />
                              <span>10</span>
                            </span>
                          </td>
                        </tr>
                      </>
                    ) : (
                      <tr>
                        <td colSpan={3} className="p-8 text-center text-[14px] text-[#6A6F81]">
                          No hay transacciones registradas en este período.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            <div className="sg-system-feedback">
              <div className="alert-system-feedback">
                <div className="alert">
                  <span className="alert-content" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
