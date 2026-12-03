"use client";

import { useEffect, useReducer, useRef } from "react";

/**
 * Minimal stand-in for the design tool's DCLogic base class, so each board's
 * own logic script (state, setState, lifecycle, renderVals) runs unchanged.
 */
export class DCLogic<P = any, S = any> {
  props: P;
  state: S = {} as S;
  _update?: () => void;

  constructor(props: P) {
    this.props = props ?? ({} as P);
  }

  setState(patch: Partial<S> | ((s: S) => Partial<S>)) {
    const next = typeof patch === "function" ? (patch as (s: S) => Partial<S>)(this.state) : patch;
    this.state = { ...this.state, ...next };
    this._update?.();
  }

  componentDidMount() {}
  componentWillUnmount() {}
  renderVals(): Record<string, any> {
    return {};
  }
}

export function useDC<T extends DCLogic>(Cls: new (props: any) => T, props: any = {}): Record<string, any> {
  const ref = useRef<T | null>(null);
  const [, force] = useReducer((x: number) => x + 1, 0);
  if (!ref.current) ref.current = new Cls(props);
  ref.current.props = props;
  ref.current._update = force;
  useEffect(() => {
    const inst = ref.current!;
    inst.componentDidMount();
    return () => inst.componentWillUnmount();
  }, []);
  return ref.current.renderVals();
}
