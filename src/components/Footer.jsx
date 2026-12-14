import React from 'react';
export default function Footer({ busy, onReset }) {
  return <footer><button className="quiet" disabled={busy} onClick={onReset}>Reset session</button></footer>;
}
