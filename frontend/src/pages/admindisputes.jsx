import {useAction} from "../services/useAction";
import { useState } from "react";
import { api } from "../services/api";
import { Load, Shell } from "./Market";
export default function Disputes() {
  const [rev, set] = useState(0);
  const { run, busy, notice } = useAction();
  return (
    <Shell title="بلاغات النزاعات">
      {notice}
      <Load key={rev} paths={["disputes"]}>
        {(list) =>
          list.length ? (
            <article className="overflow-auto">
              <table>
                <thead>
                  <tr>
                    <th>الحجز</th>
                    <th>المبلّغ</th>
                    <th>السبب</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((d) => (
                    <tr key={d._id}>
                      <td>{d.bookingId}</td>
                      <td>
                        {d.raisedBy?.fname} {d.raisedBy?.lname}
                      </td>
                      <td>{d.reason}</td>
                      <td>
                        {d.status === "resolved" ? (
                          "تم الحل"
                        ) : (
                          <button
                            disabled={busy}
                            onClick={() =>
                              run(async () => {
                                await api(
                                  "disputes/" + d._id + "/resolve",
                                  "PATCH",
                                );
                                set(rev + 1);
                              })
                            }
                          >
                            حل البلاغ
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          ) : (
            <p>لا توجد بلاغات</p>
          )
        }
      </Load>
    </Shell>
  );
}
