//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['UntieRopeDock:web'] = factory(typeof globalThis['UntieRopeDock:web'] === 'undefined' ? {} : globalThis['UntieRopeDock:web']);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [MutableIterable, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, MutableIterable, Collection]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, MutableIterable, Collection]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [KtList, MutableIterable, Collection, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, MutableIterable, Collection]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [KtSet, MutableIterable, Collection]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.w5(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(AssertionError, 'AssertionError', AssertionError_init_$Create$, Error_0);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(DurationUnit, 'DurationUnit', VOID, Enum);
  initMetadataForObject(MonotonicTimeSource, 'MonotonicTimeSource');
  initMetadataForClass(Reading, 'Reading');
  initMetadataForClass(HrTimeSource, 'HrTimeSource');
  initMetadataForClass(PerformanceTimeSource, 'PerformanceTimeSource');
  initMetadataForObject(DateNowTimeSource, 'DateNowTimeSource');
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForCompanion(Companion_5);
  initMetadataForCompanion(Companion_6);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(ReversedList$listIterator$1);
  initMetadataForClass(ReversedList, 'ReversedList', VOID, AbstractMutableList);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(IntProgression, 'IntProgression');
  function contains(value) {
    return compareTo_0(value, this.x7()) >= 0 && compareTo_0(value, this.z7()) < 0;
  }
  initMetadataForInterface(OpenEndRange, 'OpenEndRange');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression, [OpenEndRange]);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(OpenEndFloatRange, 'OpenEndFloatRange', VOID, VOID, [OpenEndRange]);
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(Duration, 'Duration', VOID, VOID, [Comparable]);
  function compareTo(other) {
    return Duration__compareTo_impl_pchp0f(this.b9(other), Companion_getInstance_9().x6_1);
  }
  initMetadataForInterface(ComparableTimeMark, 'ComparableTimeMark', VOID, VOID, [Comparable]);
  initMetadataForClass(ValueTimeMark, 'ValueTimeMark', VOID, VOID, [ComparableTimeMark]);
  initMetadataForObject(Monotonic, 'Monotonic');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Game, 'Game');
  initMetadataForClass(Hud, 'Hud', Hud);
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForClass(Note, 'Note', VOID, Enum);
  initMetadataForObject(Clock, 'Clock');
  initMetadataForObject(Stars, 'Stars');
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(Beat, 'Beat', Beat);
  initMetadataForObject(Pace, 'Pace');
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(Steady, 'Steady', Steady);
  initMetadataForClass(Gift, 'Gift');
  initMetadataForClass(Tool, 'Tool', VOID, Enum);
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Save, 'Save');
  initMetadataForClass(Mode, 'Mode', VOID, Enum);
  initMetadataForClass(StreakDay, 'StreakDay');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Wordmark, 'Wordmark', Wordmark);
  initMetadataForObject(WordmarkArt, 'WordmarkArt');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(Fx, 'Fx', Fx);
  initMetadataForObject(Glyphs, 'Glyphs');
  initMetadataForClass(Blend, 'Blend', VOID, Enum);
  initMetadataForClass(Cull, 'Cull', VOID, Enum);
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Shape, 'Shape');
  initMetadataForClass(Batch, 'Batch');
  initMetadataForClass(Program, 'Program');
  initMetadataForObject(M4, 'M4');
  initMetadataForClass(Prop, 'Prop');
  initMetadataForClass(Pool, 'Pool');
  initMetadataForClass(Part, 'Part');
  initMetadataForClass(Sketch, 'Sketch', Sketch);
  initMetadataForClass(Lifted, 'Lifted');
  initMetadataForClass(Set3, 'Set3');
  initMetadataForClass(Look, 'Look');
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(Scene, 'Scene');
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(Pile, 'Pile');
  initMetadataForClass(Out, 'Out');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Loader, 'Loader');
  initMetadataForClass(Tap, 'Tap', VOID, Enum);
  initMetadataForClass(Loading, 'Loading');
  initMetadataForClass(Landing, 'Landing');
  initMetadataForCompanion(Companion_19);
  initMetadataForInterface(Above, 'Above');
  initMetadataForClass(sam$com_thanhdesign_untieropedock_game_Strands_Above$0, 'sam$com_thanhdesign_untieropedock_game_Strands_Above$0', VOID, VOID, [Above, FunctionAdapter]);
  initMetadataForClass(CargoPlay, 'CargoPlay');
  initMetadataForCompanion(Companion_20);
  initMetadataForClass(Haul, 'Haul');
  initMetadataForCompanion(Companion_21);
  initMetadataForClass(Relief, 'Relief');
  initMetadataForClass(SplittableRandom, 'SplittableRandom');
  initMetadataForClass(ByteReader, 'ByteReader');
  initMetadataForClass(Tap_0, 'Tap', VOID, Enum);
  initMetadataForClass(Step, 'Step');
  initMetadataForClass(Landing_0, 'Landing');
  initMetadataForClass(Lie, 'Lie');
  initMetadataForClass(Joint, 'Joint');
  initMetadataForClass(Seat, 'Seat');
  initMetadataForClass(Way, 'Way', Way);
  initMetadataForCompanion(Companion_22);
  initMetadataForClass(sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0, 'sam$com_thanhdesign_untieropedock_game_Strands_Above$0', VOID, VOID, [Above, FunctionAdapter]);
  initMetadataForClass(KnotPlay, 'KnotPlay');
  initMetadataForCompanion(Companion_23);
  initMetadataForClass(Tangle, 'Tangle');
  initMetadataForCompanion(Companion_24);
  initMetadataForClass(Knot, 'Knot');
  initMetadataForClass(Rule, 'Rule', VOID, Enum);
  initMetadataForClass(Move, 'Move');
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Untier$solve$Node, 'Node');
  initMetadataForObject(Untier, 'Untier');
  initMetadataForCompanion(Companion_25);
  initMetadataForClass(Holes, 'Holes');
  initMetadataForClass(Shelf, 'Shelf');
  initMetadataForCompanion(Companion_26);
  initMetadataForClass(Strands, 'Strands');
  initMetadataForClass(Studio, 'Studio', Studio);
  initMetadataForClass(Thing, 'Thing');
  initMetadataForClass(Cue, 'Cue', VOID, Enum);
  initMetadataForCompanion(Companion_27);
  initMetadataForClass(Rope, 'Rope');
  initMetadataForCompanion(Companion_28);
  initMetadataForClass(Peg, 'Peg');
  initMetadataForClass(Boat, 'Boat');
  initMetadataForCompanion(Companion_29);
  initMetadataForClass(Coil, 'Coil');
  initMetadataForClass(Cues, 'Cues', Cues);
  initMetadataForObject(Ease, 'Ease');
  initMetadataForClass(Kept, 'Kept');
  initMetadataForClass(run$host$1);
  initMetadataForClass(Mesh, 'Mesh');
  initMetadataForClass(WebGpu, 'WebGpu');
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function sortedArray(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.slice();
    sort(this_0);
    return this_0;
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
      count = count + 1 | 0;
    }
    return count === 0 ? NaN : sum / count;
  }
  function get_indices_0(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_1(_this__u8e3s4));
  }
  function max(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException_init_$Create$();
    var max = _this__u8e3s4[0];
    var inductionVariable = 1;
    var last = get_lastIndex_1(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = _this__u8e3s4[i];
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = max;
        max = Math.max(a, e);
      }
       while (!(i === last));
    return max;
  }
  function get_indices_1(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_2(_this__u8e3s4));
  }
  function max_0(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException_init_$Create$();
    var max = _this__u8e3s4[0];
    var inductionVariable = 1;
    var last = get_lastIndex_0(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = _this__u8e3s4[i];
        if (max < e)
          max = e;
      }
       while (!(i === last));
    return max;
  }
  function sum(_this__u8e3s4) {
    var sum = 0.0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
    }
    return sum;
  }
  function sum_0(_this__u8e3s4) {
    var sum = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element | 0;
    }
    return sum;
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.length / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_1(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4[index];
        _this__u8e3s4[index] = _this__u8e3s4[reverseIndex];
        _this__u8e3s4[reverseIndex] = tmp;
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + elements.i() | 0);
      result.m(_this__u8e3s4);
      result.m(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function plus_0(_this__u8e3s4, element) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + 1 | 0);
    result.m(_this__u8e3s4);
    result.n(element);
    return result;
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.i() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.i();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.n(_this__u8e3s4.p(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.o(n);
          while (_iterator__ex2g4s.g()) {
            var item = _iterator__ex2g4s.h();
            list.n(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.f();
    while (_iterator__ex2g4s_0.g()) {
      var item_0 = _iterator__ex2g4s_0.h();
      if (count >= n)
        list.n(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.i() : false) ? _this__u8e3s4.p(index) : null;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.i()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.p(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.i())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      list.n(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function toIntArray(_this__u8e3s4) {
    var result = new Int32Array(_this__u8e3s4.i());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.q())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.p(get_lastIndex_3(_this__u8e3s4));
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.q() ? null : _this__u8e3s4.p(0);
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.h();
      while (iterator.g())
        last_0 = iterator.h();
      return last_0;
    }
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.h();
    }
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.i() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function toCollection(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      destination.n(item);
    }
    return destination;
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.q())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.p(0);
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_7().r_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_8.s(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast_1(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function step(_this__u8e3s4, step) {
    checkStepIsPositive(step > 0, step);
    return Companion_instance_8.s(_this__u8e3s4.t_1, _this__u8e3s4.u_1, _this__u8e3s4.v_1 > 0 ? step : -step | 0);
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (compare(minimumValue, maximumValue) > 0)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue.toString() + ' is less than minimum ' + minimumValue.toString() + '.');
    if (compare(_this__u8e3s4, minimumValue) < 0)
      return minimumValue;
    if (compare(_this__u8e3s4, maximumValue) > 0)
      return maximumValue;
    return _this__u8e3s4;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.w_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).f = function () {
    return this.w_1.f();
  };
  function getOrNull_1(_this__u8e3s4, index) {
    return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.x_1, other instanceof Char ? other.x_1 : THROW_CCE());
  }
  function Char__plus_impl_qi7pgj($this, other) {
    return numberToChar(_get_value__a43j40($this) + other | 0);
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.x_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.y_1 = _Char___init__impl__6a9atx(0);
    this.z_1 = _Char___init__impl__6a9atx(65535);
    this.a1_1 = _Char___init__impl__6a9atx(55296);
    this.b1_1 = _Char___init__impl__6a9atx(56319);
    this.c1_1 = _Char___init__impl__6a9atx(56320);
    this.d1_1 = _Char___init__impl__6a9atx(57343);
    this.e1_1 = _Char___init__impl__6a9atx(55296);
    this.f1_1 = _Char___init__impl__6a9atx(57343);
    this.g1_1 = 2;
    this.h1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.x_1 = value;
  }
  protoOf(Char).i1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.x_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.x_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.x_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.x_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function MutableIterable() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.q1_1 = name;
    this.r1_1 = ordinal;
  }
  protoOf(Enum).s1 = function (other) {
    return compareTo_0(this.r1_1, other.r1_1);
  };
  protoOf(Enum).d = function (other) {
    return this.s1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.q1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.t1_1 = new Long(0, -2147483648);
    this.u1_1 = new Long(-1, 2147483647);
    this.v1_1 = 8;
    this.w1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.x1_1 = low;
    this.y1_1 = high;
  }
  protoOf(Long).z1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    return this.z1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function longArray(size) {
    var tmp0 = 'LongArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), new Long(0, 0));
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function longArrayOf(arr) {
    var tmp0 = 'LongArray';
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'withType' call
    var array = arr.slice();
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  function get_bufFloat32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat32;
  }
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function floatToRawBits(value) {
    _init_properties_bitUtils_kt__nfcg4k();
    get_bufFloat32()[0] = value;
    return get_bufInt32()[0];
  }
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === other.y1_1 && _this__u8e3s4.x1_1 === other.x1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.x1_1 ^ l.y1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1 >= 0 ? _this__u8e3s4.x1_1 : 4.294967296E9 + _this__u8e3s4.x1_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === 0 && _this__u8e3s4.x1_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.x1_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.x1_1, ~_this__u8e3s4.y1_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.y1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.y1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 << numBits_0, _this__u8e3s4.y1_1 << numBits_0 | (_this__u8e3s4.x1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.x1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.x1_1 ^ other.x1_1, _this__u8e3s4.y1_1 ^ other.y1_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.y1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.y1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo_0(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function primitiveArrayConcat(args) {
    var size_local = 0;
    var inductionVariable = 0;
    var last = args.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = size_local;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        size_local = tmp + args[i].length | 0;
      }
       while (!(i === last));
    var a = args[0];
    // Inline function 'kotlin.js.unsafeCast' call
    var result = new a.constructor(size_local);
    // Inline function 'kotlin.js.asDynamic' call
    if (a.$type$ != null) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'withType' call
      result.$type$ = a.$type$;
    }
    size_local = 0;
    var inductionVariable_0 = 0;
    var last_0 = args.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var arr = args[i_0];
        var inductionVariable_1 = 0;
        var last_1 = arr.length - 1 | 0;
        if (inductionVariable_1 <= last_1)
          do {
            var j = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var _unary__edvuaz = size_local;
            size_local = _unary__edvuaz + 1 | 0;
            result[_unary__edvuaz] = arr[j];
          }
           while (!(j === last_1));
      }
       while (!(i_0 === last_0));
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return result;
  }
  function arrayConcat(args) {
    var len = args.length;
    // Inline function 'kotlin.js.unsafeCast' call
    var typed = Array(len);
    var inductionVariable = 0;
    var last = len - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var arr = args[i];
        if (!(!(arr == null) ? isArray(arr) : false)) {
          typed[i] = [].slice.call(arr);
        } else {
          typed[i] = arr;
        }
      }
       while (!(i === last));
    return [].concat.apply([], typed);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int8Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_2(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int16Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int16Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function fill_1(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function fill_2(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf_3(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Float32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Float32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function sort(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = undefined;
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function contentHashCode(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function contentToString(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : joinToString(_this__u8e3s4, ', ', '[', ']');
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().d2_1, ch);
    var diff = ch - Digit_getInstance().d2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.d2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function toRawBits(_this__u8e3s4) {
    return floatToRawBits(_this__u8e3s4);
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_4.c2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_4.c2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function collectionsSort(list, comparator) {
    if (list.i() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.e2(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).m = function (elements) {
    this.f2();
    var modified = false;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (this.n(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).f2 = function () {
  };
  function IteratorImpl($outer) {
    this.i2_1 = $outer;
    this.g2_1 = 0;
    this.h2_1 = -1;
  }
  protoOf(IteratorImpl).g = function () {
    return this.g2_1 < this.i2_1.i();
  };
  protoOf(IteratorImpl).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.g2_1;
    this.g2_1 = _unary__edvuaz + 1 | 0;
    tmp.h2_1 = _unary__edvuaz;
    return this.i2_1.p(this.h2_1);
  };
  protoOf(IteratorImpl).j2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.h2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.i2_1.l2(this.h2_1);
    this.g2_1 = this.h2_1;
    this.h2_1 = -1;
  };
  function ListIteratorImpl($outer, index) {
    this.p2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_4.q2(index, this.p2_1.i());
    this.g2_1 = index;
  }
  protoOf(ListIteratorImpl).r2 = function () {
    return this.g2_1 > 0;
  };
  protoOf(ListIteratorImpl).s2 = function () {
    return this.g2_1;
  };
  protoOf(ListIteratorImpl).t2 = function () {
    if (!this.r2())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    this.g2_1 = this.g2_1 - 1 | 0;
    tmp.h2_1 = this.g2_1;
    return this.p2_1.p(this.h2_1);
  };
  protoOf(ListIteratorImpl).u2 = function () {
    return this.g2_1 - 1 | 0;
  };
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.w2_1 = list;
    this.x2_1 = fromIndex;
    this.y2_1 = 0;
    Companion_instance_4.c2(this.x2_1, toIndex, this.w2_1.i());
    this.y2_1 = toIndex - this.x2_1 | 0;
  }
  protoOf(SubList).z2 = function (index, element) {
    Companion_instance_4.q2(index, this.y2_1);
    this.w2_1.z2(this.x2_1 + index | 0, element);
    this.y2_1 = this.y2_1 + 1 | 0;
  };
  protoOf(SubList).p = function (index) {
    Companion_instance_4.a3(index, this.y2_1);
    return this.w2_1.p(this.x2_1 + index | 0);
  };
  protoOf(SubList).l2 = function (index) {
    Companion_instance_4.a3(index, this.y2_1);
    var result = this.w2_1.l2(this.x2_1 + index | 0);
    this.y2_1 = this.y2_1 - 1 | 0;
    return result;
  };
  protoOf(SubList).e2 = function (index, element) {
    Companion_instance_4.a3(index, this.y2_1);
    return this.w2_1.e2(this.x2_1 + index | 0, element);
  };
  protoOf(SubList).i = function () {
    return this.y2_1;
  };
  protoOf(SubList).f2 = function () {
    return this.w2_1.f2();
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.k2_1 = 0;
  }
  protoOf(AbstractMutableList).n = function (element) {
    this.f2();
    this.z2(this.i(), element);
    return true;
  };
  protoOf(AbstractMutableList).f = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).j1 = function (element) {
    return this.b3(element) >= 0;
  };
  protoOf(AbstractMutableList).b3 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).o = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).c3 = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.d3(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_4.e3(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.h3_1 = null;
    this.i3_1 = null;
  }
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_6.n3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_6.o3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.l_1 = true;
    tmp.p3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.i();
    // Inline function 'kotlin.js.asDynamic' call
    $this.k_1.length = $this.i() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.a3(index, $this.i());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.q2(index, $this.i());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.k_1 = array;
    this.l_1 = false;
  }
  protoOf(ArrayList).i = function () {
    return this.k_1.length;
  };
  protoOf(ArrayList).p = function (index) {
    return this.k_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).e2 = function (index, element) {
    this.f2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.k_1[index];
    this.k_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).n = function (element) {
    this.f2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.push(element);
    this.k2_1 = this.k2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).z2 = function (index, element) {
    this.f2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.splice(insertionRangeCheck(this, index), 0, element);
    this.k2_1 = this.k2_1 + 1 | 0;
  };
  protoOf(ArrayList).m = function (elements) {
    this.f2();
    if (elements.q())
      return false;
    var offset = increaseLength(this, elements.i());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.k_1[offset + index_0 | 0] = item;
    }
    this.k2_1 = this.k2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).l2 = function (index) {
    this.f2();
    rangeCheck(this, index);
    this.k2_1 = this.k2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_3(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).q3 = function (element) {
    this.f2();
    var inductionVariable = 0;
    var last = this.k_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(this.k_1[index], element)) {
          // Inline function 'kotlin.js.asDynamic' call
          this.k_1.splice(index, 1);
          this.k2_1 = this.k2_1 + 1 | 0;
          return true;
        }
      }
       while (inductionVariable <= last);
    return false;
  };
  protoOf(ArrayList).r3 = function () {
    this.f2();
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.k_1 = [];
    this.k2_1 = this.k2_1 + 1 | 0;
  };
  protoOf(ArrayList).b3 = function (element) {
    return indexOf(this.k_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.k_1);
  };
  protoOf(ArrayList).s3 = function () {
    return [].slice.call(this.k_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.s3();
  };
  protoOf(ArrayList).f2 = function () {
    if (this.l_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.x3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  protoOf(HashMap).r3 = function () {
    this.x3_1.r3();
  };
  protoOf(HashMap).n1 = function (key) {
    return this.x3_1.z3(key);
  };
  protoOf(HashMap).p1 = function () {
    var tmp0_elvis_lhs = this.y3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.x3_1);
      this.y3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).o1 = function (key) {
    return this.x3_1.o1(key);
  };
  protoOf(HashMap).j3 = function (key, value) {
    return this.x3_1.j3(key, value);
  };
  protoOf(HashMap).i = function () {
    return this.x3_1.i();
  };
  function HashMap() {
    this.y3_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).f = function () {
    return this.b4_1.c4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.b4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).i = function () {
    return this.b4_1.i();
  };
  protoOf(HashMapEntrySetBase).q = function () {
    return this.b4_1.i() === 0;
  };
  protoOf(HashMapEntrySetBase).d4 = function (element) {
    return this.b4_1.f4(element);
  };
  protoOf(HashMapEntrySetBase).j1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.d4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).e4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).n = function (element) {
    return this.e4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).m = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).k1 = function (elements) {
    return this.b4_1.g4(elements);
  };
  protoOf(HashMapEntrySetBase).f2 = function () {
    return this.b4_1.h4();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.i4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).n = function (element) {
    return this.i4_1.j3(element, true) == null;
  };
  protoOf(HashSet).r3 = function () {
    this.i4_1.r3();
  };
  protoOf(HashSet).j1 = function (element) {
    return this.i4_1.z3(element);
  };
  protoOf(HashSet).q = function () {
    return this.i4_1.i() === 0;
  };
  protoOf(HashSet).f = function () {
    return this.i4_1.j4();
  };
  protoOf(HashSet).i = function () {
    return this.i4_1.i();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.u4_1.r4_1 === $this.w4_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function _get_capacity__a9k9f3($this) {
    return $this.k4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.n4_1.length;
  }
  function registerModification($this) {
    $this.r4_1 = $this.r4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.p4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.p4_1 | 0;
    var gaps = $this.p4_1 - $this.i() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_4.x4(_get_capacity__a9k9f3($this), minCapacity);
      $this.k4_1 = copyOfUninitializedElements($this.k4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.l4_1;
      tmp.l4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.m4_1 = copyOf($this.m4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.l4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.l4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.q4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.l4_1;
    while (i < $this.p4_1) {
      var hash = $this.m4_1[i];
      if (hash >= 0) {
        $this.k4_1[j] = $this.k4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.m4_1[j] = hash;
          $this.n4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.k4_1, j, $this.p4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.p4_1);
    }
    $this.p4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.p4_1 > $this.s4_1) {
      compact($this, false);
    }
    $this.n4_1 = new Int32Array(newHashSize);
    $this.q4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.p4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.k4_1[i]);
    var probesLeft = $this.o4_1;
    while (true) {
      var index = $this.n4_1[hash_0];
      if (index === 0) {
        $this.n4_1[hash_0] = i + 1 | 0;
        $this.m4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.o4_1;
    while (true) {
      var index = $this.n4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.k4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function addKey($this, key) {
    $this.h4();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.o4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.n4_1[hash_0];
        if (index === 0) {
          if ($this.p4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.p4_1;
          $this.p4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.k4_1[putIndex] = key;
          $this.m4_1[putIndex] = hash_0;
          $this.n4_1[hash_0] = putIndex + 1 | 0;
          $this.s4_1 = $this.s4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.o4_1)
            $this.o4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.k4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.k4_1, index);
    var tmp0_safe_receiver = $this.l4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.m4_1[index]);
    $this.m4_1[index] = -1;
    $this.s4_1 = $this.s4_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.n4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.o4_1) {
        $this.n4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.n4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.k4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.n4_1[hole] = index;
        $this.m4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.s4_1 === other.i() && $this.g4(other.p1());
  }
  function Companion_3() {
    this.y4_1 = -1640531527;
    this.z4_1 = 8;
    this.a5_1 = 2;
    this.b5_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.c5_1 = map;
    this.d5_1 = 0;
    this.e5_1 = -1;
    this.f5_1 = this.c5_1.r4_1;
    this.g5();
  }
  protoOf(Itr).g5 = function () {
    while (this.d5_1 < this.c5_1.p4_1 && this.c5_1.m4_1[this.d5_1] < 0) {
      this.d5_1 = this.d5_1 + 1 | 0;
    }
  };
  protoOf(Itr).g = function () {
    return this.d5_1 < this.c5_1.p4_1;
  };
  protoOf(Itr).j2 = function () {
    this.h5();
    // Inline function 'kotlin.check' call
    if (!!(this.e5_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.c5_1.h4();
    removeEntryAt(this.c5_1, this.e5_1);
    this.e5_1 = -1;
    this.f5_1 = this.c5_1.r4_1;
  };
  protoOf(Itr).h5 = function () {
    if (!(this.c5_1.r4_1 === this.f5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).h = function () {
    this.h5();
    if (this.d5_1 >= this.c5_1.p4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.d5_1;
    this.d5_1 = _unary__edvuaz + 1 | 0;
    tmp.e5_1 = _unary__edvuaz;
    var result = this.c5_1.k4_1[this.e5_1];
    this.g5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).h = function () {
    this.h5();
    if (this.d5_1 >= this.c5_1.p4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.d5_1;
    this.d5_1 = _unary__edvuaz + 1 | 0;
    tmp.e5_1 = _unary__edvuaz;
    var result = new EntryRef(this.c5_1, this.e5_1);
    this.g5();
    return result;
  };
  protoOf(EntriesItr).q5 = function () {
    if (this.d5_1 >= this.c5_1.p4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.d5_1;
    this.d5_1 = _unary__edvuaz + 1 | 0;
    tmp.e5_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.c5_1.k4_1[this.e5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.c5_1.l4_1)[this.e5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.g5();
    return result;
  };
  protoOf(EntriesItr).r5 = function (sb) {
    if (this.d5_1 >= this.c5_1.p4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.d5_1;
    this.d5_1 = _unary__edvuaz + 1 | 0;
    tmp.e5_1 = _unary__edvuaz;
    var key = this.c5_1.k4_1[this.e5_1];
    if (equals(key, this.c5_1))
      sb.u5('(this Map)');
    else
      sb.t5(key);
    sb.v5(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.c5_1.l4_1)[this.e5_1];
    if (equals(value, this.c5_1))
      sb.u5('(this Map)');
    else
      sb.t5(value);
    this.g5();
  };
  function EntryRef(map, index) {
    this.u4_1 = map;
    this.v4_1 = index;
    this.w4_1 = this.u4_1.r4_1;
  }
  protoOf(EntryRef).l1 = function () {
    checkForComodification(this);
    return this.u4_1.k4_1[this.v4_1];
  };
  protoOf(EntryRef).m1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.u4_1.l4_1)[this.v4_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.l1(), this.l1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.m1(), this.m1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.l1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.m1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.l1()) + '=' + toString_0(this.m1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.k4_1 = keysArray;
    this.l4_1 = valuesArray;
    this.m4_1 = presenceArray;
    this.n4_1 = hashArray;
    this.o4_1 = maxProbeDistance;
    this.p4_1 = length;
    this.q4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.r4_1 = 0;
    this.s4_1 = 0;
    this.t4_1 = false;
  }
  protoOf(InternalHashMap).i = function () {
    return this.s4_1;
  };
  protoOf(InternalHashMap).o1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.l4_1)[index];
  };
  protoOf(InternalHashMap).z3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).j3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).r3 = function () {
    this.h4();
    var inductionVariable = 0;
    var last = this.p4_1 - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hash = this.m4_1[i];
        if (hash >= 0) {
          this.n4_1[hash] = 0;
          this.m4_1[i] = -1;
        }
      }
       while (!(i === last));
    resetRange(this.k4_1, 0, this.p4_1);
    var tmp0_safe_receiver = this.l4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetRange(tmp0_safe_receiver, 0, this.p4_1);
    }
    this.s4_1 = 0;
    this.p4_1 = 0;
    registerModification(this);
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.c4();
    while (it.g()) {
      result = result + it.q5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.s4_1, 3) | 0);
    sb.u5('{');
    var i = 0;
    var it = this.c4();
    while (it.g()) {
      if (i > 0) {
        sb.u5(', ');
      }
      it.r5(sb);
      i = i + 1 | 0;
    }
    sb.u5('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).h4 = function () {
    if (this.t4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).f4 = function (entry) {
    var index = findKey(this, entry.l1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.l4_1)[index], entry.m1());
  };
  protoOf(InternalHashMap).w5 = function (entry) {
    return this.f4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).j4 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).c4 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function RandomAccess() {
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function NumberFormatException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function AssertionError_init_$Init$($this) {
    Error_init_$Init$($this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$() {
    var tmp = AssertionError_init_$Init$(objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$);
    return tmp;
  }
  function AssertionError_init_$Init$_0(message, $this) {
    var tmp = message == null ? null : toString_1(message);
    Error_init_$Init$_0(tmp, message instanceof Error ? message : null, $this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$_0(message) {
    var tmp = AssertionError_init_$Init$_0(message, objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$_0);
    return tmp;
  }
  function AssertionError() {
    captureStack(this, AssertionError);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function abs_0(n) {
    return n < 0 ? -n | 0 : n;
  }
  function roundToLong(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > toNumber(new Long(-1, 2147483647))) {
      tmp = new Long(-1, 2147483647);
    } else if (_this__u8e3s4 < toNumber(new Long(0, -2147483648))) {
      tmp = new Long(0, -2147483648);
    } else {
      tmp = numberToLong(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.z5_1 = jClass;
    this.a6_1 = simpleName;
    this.b6_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).c6 = function () {
    return this.z5_1;
  };
  protoOf(PrimitiveKClassImpl).d6 = function () {
    return this.a6_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.c6(), other.c6()) && this.d6() == other.d6());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.d6();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.d6();
  };
  function NothingKClassImpl() {
  }
  function KProperty0() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.s5_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.s5_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.s5_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.s5_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).v5 = function (value) {
    this.s5_1 = this.s5_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).e = function (value) {
    this.s5_1 = this.s5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).t5 = function (value) {
    this.s5_1 = this.s5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).e6 = function (value) {
    return this.u5(value.toString());
  };
  protoOf(StringBuilder).f6 = function (value) {
    return this.u5(value.toString());
  };
  protoOf(StringBuilder).u5 = function (value) {
    var tmp = this;
    var tmp_0 = this.s5_1;
    tmp.s5_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).g6 = function (index, value) {
    Companion_instance_4.q2(index, this.a());
    this.s5_1 = substring(this.s5_1, 0, index) + toString(value) + substring_0(this.s5_1, index);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.s5_1;
  };
  protoOf(StringBuilder).h6 = function (index, value) {
    Companion_instance_4.a3(index, this.a());
    this.s5_1 = substring(this.s5_1, 0, index) + toString(value) + substring_0(this.s5_1, index + 1 | 0);
  };
  protoOf(StringBuilder).i6 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    Companion_instance_4.j6(startIndex, endIndex, stringCsq.length);
    this.s5_1 = this.s5_1 + substring(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function toDoubleOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.takeIf' call
    var this_0 = +_this__u8e3s4;
    var tmp;
    if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function isNaN_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    switch (_this__u8e3s4.toLowerCase()) {
      case 'nan':
      case '+nan':
      case '-nan':
        return true;
      default:
        return false;
    }
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_1(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo_0(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.k6_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).l6 = function (a, b) {
    return this.k6_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).a2 = function () {
    return this.k6_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_1(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    DurationUnit_NANOSECONDS_instance = new DurationUnit('NANOSECONDS', 0, 1.0);
    DurationUnit_MICROSECONDS_instance = new DurationUnit('MICROSECONDS', 1, 1000.0);
    DurationUnit_MILLISECONDS_instance = new DurationUnit('MILLISECONDS', 2, 1000000.0);
    DurationUnit_SECONDS_instance = new DurationUnit('SECONDS', 3, 1.0E9);
    DurationUnit_MINUTES_instance = new DurationUnit('MINUTES', 4, 6.0E10);
    DurationUnit_HOURS_instance = new DurationUnit('HOURS', 5, 3.6E12);
    DurationUnit_DAYS_instance = new DurationUnit('DAYS', 6, 8.64E13);
  }
  var DurationUnit_NANOSECONDS_instance;
  var DurationUnit_MICROSECONDS_instance;
  var DurationUnit_MILLISECONDS_instance;
  var DurationUnit_SECONDS_instance;
  var DurationUnit_MINUTES_instance;
  var DurationUnit_HOURS_instance;
  var DurationUnit_DAYS_instance;
  function DurationUnit(name, ordinal, scale) {
    Enum.call(this, name, ordinal);
    this.o6_1 = scale;
  }
  function convertDurationUnit(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.o6_1, targetUnit.o6_1);
    return sourceCompareTarget > 0 ? value * (sourceUnit.o6_1 / targetUnit.o6_1) : sourceCompareTarget < 0 ? value / (targetUnit.o6_1 / sourceUnit.o6_1) : value;
  }
  function convertDurationUnit_0(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.o6_1, targetUnit.o6_1);
    var tmp;
    if (sourceCompareTarget > 0) {
      var scale = numberToLong(sourceUnit.o6_1 / targetUnit.o6_1);
      var result = multiply(value, scale);
      tmp = equalsLong(divide(result, scale), value) ? result : compare(value, new Long(0, 0)) > 0 ? new Long(-1, 2147483647) : new Long(0, -2147483648);
    } else if (sourceCompareTarget < 0) {
      tmp = divide(value, numberToLong(targetUnit.o6_1 / sourceUnit.o6_1));
    } else {
      tmp = value;
    }
    return tmp;
  }
  function DurationUnit_NANOSECONDS_getInstance() {
    static_init();
    return DurationUnit_NANOSECONDS_instance;
  }
  function DurationUnit_MICROSECONDS_getInstance() {
    static_init();
    return DurationUnit_MICROSECONDS_instance;
  }
  function DurationUnit_MILLISECONDS_getInstance() {
    static_init();
    return DurationUnit_MILLISECONDS_instance;
  }
  function DurationUnit_SECONDS_getInstance() {
    static_init();
    return DurationUnit_SECONDS_instance;
  }
  function DurationUnit_MINUTES_getInstance() {
    static_init();
    return DurationUnit_MINUTES_instance;
  }
  function DurationUnit_HOURS_getInstance() {
    static_init();
    return DurationUnit_HOURS_instance;
  }
  function DurationUnit_DAYS_getInstance() {
    static_init();
    return DurationUnit_DAYS_instance;
  }
  function MonotonicTimeSource() {
    MonotonicTimeSource_instance = this;
    var tmp = this;
    // Inline function 'kotlin.run' call
    var isNode = typeof process !== 'undefined' && process.versions && !!process.versions.node;
    var tmp_0;
    if (isNode) {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = process;
      tmp_0 = new HrTimeSource(tmp$ret$2);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = typeof self !== 'undefined' ? self : globalThis;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.performance;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = new PerformanceTimeSource(tmp1_safe_receiver);
      }
      var tmp2_elvis_lhs = tmp_1;
      tmp_0 = tmp2_elvis_lhs == null ? DateNowTimeSource_instance : tmp2_elvis_lhs;
    }
    tmp.p6_1 = tmp_0;
  }
  protoOf(MonotonicTimeSource).q6 = function () {
    return this.p6_1.q6();
  };
  protoOf(MonotonicTimeSource).r6 = function () {
    return new ValueTimeMark(this.q6());
  };
  protoOf(MonotonicTimeSource).s6 = function (timeMark) {
    return this.p6_1.s6(timeMark);
  };
  protoOf(MonotonicTimeSource).t6 = function (one, another) {
    return this.p6_1.t6(one, another);
  };
  var MonotonicTimeSource_instance;
  function MonotonicTimeSource_getInstance() {
    if (MonotonicTimeSource_instance == null)
      new MonotonicTimeSource();
    return MonotonicTimeSource_instance;
  }
  function Reading(components) {
    this.u6_1 = components;
  }
  protoOf(Reading).equals = function (other) {
    var tmp;
    if (other instanceof Reading) {
      tmp = contentEquals(this.u6_1, other.u6_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Reading).hashCode = function () {
    return contentHashCode(this.u6_1);
  };
  protoOf(Reading).toString = function () {
    return contentToString(this.u6_1);
  };
  function HrTimeSource(process) {
    this.v6_1 = process;
  }
  protoOf(HrTimeSource).q6 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(new Reading(this.v6_1.hrtime()));
  };
  protoOf(HrTimeSource).r6 = function () {
    return new ValueTimeMark(this.q6());
  };
  protoOf(HrTimeSource).s6 = function (timeMark) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.let' call
    var destruct = this.v6_1.hrtime((tmp instanceof Reading ? tmp : THROW_CCE()).u6_1);
    // Inline function 'kotlin.collections.component1' call
    var seconds = destruct[0];
    // Inline function 'kotlin.collections.component2' call
    var nanos = destruct[1];
    return Duration__plus_impl_yu9v8f(toDuration(seconds, DurationUnit_SECONDS_getInstance()), toDuration(nanos, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).t6 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var _destruct__k2r9zo = tmp instanceof Reading ? tmp : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s1 = _destruct__k2r9zo.u6_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n1 = _destruct__k2r9zo.u6_1[1];
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var _destruct__k2r9zo_0 = tmp_0 instanceof Reading ? tmp_0 : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s2 = _destruct__k2r9zo_0.u6_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n2 = _destruct__k2r9zo_0.u6_1[1];
    return Duration__plus_impl_yu9v8f(s1 === s2 && n1 === n2 ? Companion_getInstance_9().x6_1 : toDuration(s1 - s2, DurationUnit_SECONDS_getInstance()), toDuration(n1 - n2, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).toString = function () {
    return 'TimeSource(process.hrtime())';
  };
  function read($this) {
    return $this.c7_1.now();
  }
  function PerformanceTimeSource(performance) {
    this.c7_1 = performance;
  }
  protoOf(PerformanceTimeSource).q6 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read(this));
  };
  protoOf(PerformanceTimeSource).r6 = function () {
    return new ValueTimeMark(this.q6());
  };
  protoOf(PerformanceTimeSource).s6 = function (timeMark) {
    Companion_getInstance_9();
    var tmp = read(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(PerformanceTimeSource).t6 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_9().x6_1;
    } else {
      Companion_getInstance_9();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(PerformanceTimeSource).toString = function () {
    return 'TimeSource(self.performance.now())';
  };
  function read_0($this) {
    return Date.now();
  }
  function DateNowTimeSource() {
  }
  protoOf(DateNowTimeSource).q6 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read_0(this));
  };
  protoOf(DateNowTimeSource).r6 = function () {
    return new ValueTimeMark(this.q6());
  };
  protoOf(DateNowTimeSource).s6 = function (timeMark) {
    Companion_getInstance_9();
    var tmp = read_0(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(DateNowTimeSource).t6 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_9().x6_1;
    } else {
      Companion_getInstance_9();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(DateNowTimeSource).toString = function () {
    return 'TimeSource(Date.now())';
  };
  var DateNowTimeSource_instance;
  function DateNowTimeSource_getInstance() {
    return DateNowTimeSource_instance;
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).j1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var element_0 = _iterator__ex2g4s.h();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).k1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.j1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).q = function () {
    return this.i() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.e7_1 = $outer;
    this.d7_1 = 0;
  }
  protoOf(IteratorImpl_0).g = function () {
    return this.d7_1 < this.e7_1.i();
  };
  protoOf(IteratorImpl_0).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.d7_1;
    this.d7_1 = _unary__edvuaz + 1 | 0;
    return this.e7_1.p(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.h7_1 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_4.q2(index, this.h7_1.i());
    this.d7_1 = index;
  }
  protoOf(ListIteratorImpl_0).r2 = function () {
    return this.d7_1 > 0;
  };
  protoOf(ListIteratorImpl_0).s2 = function () {
    return this.d7_1;
  };
  protoOf(ListIteratorImpl_0).t2 = function () {
    if (!this.r2())
      throw NoSuchElementException_init_$Create$();
    this.d7_1 = this.d7_1 - 1 | 0;
    return this.h7_1.p(this.d7_1);
  };
  protoOf(ListIteratorImpl_0).u2 = function () {
    return this.d7_1 - 1 | 0;
  };
  function Companion_4() {
    this.b2_1 = 2147483639;
  }
  protoOf(Companion_4).a3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).q2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).c2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_4).j6 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(Companion_4).x4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_4).e3 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var e = _iterator__ex2g4s.h();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_4).d3 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    var otherIterator = other.f();
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var elem = _iterator__ex2g4s.h();
      var elemOther = otherIterator.h();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).f = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).o = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.d3(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_4.e3(this);
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.l1()) + '=' + toString_3($this, entry.m1());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.p1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.l1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap() {
    this.k3_1 = null;
    this.l3_1 = null;
  }
  protoOf(AbstractMap).n1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).m3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.l1();
    var value = entry.m1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).o1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).n1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.i() === other.i()))
      return false;
    var tmp0 = other.p1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.m3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).o1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.p1());
  };
  protoOf(AbstractMap).i = function () {
    return this.p1().i();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.p1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_6() {
  }
  protoOf(Companion_6).o3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_6).n3 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    return c.k1(other);
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function get_lastIndex_3(_this__u8e3s4) {
    return _this__u8e3s4.i() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.q()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.i();
    var destination = Array(size);
    var iterator = collection.f();
    var index = 0;
    while (iterator.g()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.h();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.i7_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.q();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).i = function () {
    return 0;
  };
  protoOf(EmptyList).q = function () {
    return true;
  };
  protoOf(EmptyList).p = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).f = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).o = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).g = function () {
    return false;
  };
  protoOf(EmptyIterator).r2 = function () {
    return false;
  };
  protoOf(EmptyIterator).s2 = function () {
    return 0;
  };
  protoOf(EmptyIterator).u2 = function () {
    return -1;
  };
  protoOf(EmptyIterator).h = function () {
    throw NoSuchElementException_init_$Create$();
  };
  protoOf(EmptyIterator).t2 = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function get_indices_2(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.i() - 1 | 0);
  }
  function listOfNotNull(element) {
    return !(element == null) ? listOf(element) : emptyList();
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.i()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.p(0));
      default:
        return _this__u8e3s4;
    }
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.i();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.j7(key);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.getOrElseIfMissing' call
      var value = _this__u8e3s4.o1(key);
      if (value == null && !_this__u8e3s4.n1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = value;
        break $l$block_0;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    if (!isInterface(_this__u8e3s4, RandomAccess)) {
      return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
    }
    var writeIndex = 0;
    var inductionVariable = 0;
    var last = get_lastIndex_3(_this__u8e3s4);
    if (inductionVariable <= last)
      $l$loop: do {
        var readIndex = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = _this__u8e3s4.p(readIndex);
        if (predicate(element) === predicateResultToRemove)
          continue $l$loop;
        if (!(writeIndex === readIndex)) {
          _this__u8e3s4.e2(writeIndex, element);
        }
        writeIndex = writeIndex + 1 | 0;
      }
       while (!(readIndex === last));
    if (writeIndex < _this__u8e3s4.i()) {
      var inductionVariable_0 = get_lastIndex_3(_this__u8e3s4);
      var last_0 = writeIndex;
      if (last_0 <= inductionVariable_0)
        do {
          var removeIndex = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          _this__u8e3s4.l2(removeIndex);
        }
         while (!(removeIndex === last_0));
      return true;
    } else {
      return false;
    }
  }
  function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    var $this$with = _this__u8e3s4.f();
    while ($this$with.g())
      if (predicate($this$with.h()) === predicateResultToRemove) {
        $this$with.j2();
        result = true;
      }
    return result;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.m(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (_this__u8e3s4.n(item))
          result = true;
      }
      return result;
    }
  }
  function removeLastOrNull(_this__u8e3s4) {
    return _this__u8e3s4.q() ? null : _this__u8e3s4.l2(get_lastIndex_3(_this__u8e3s4));
  }
  function IntIterator() {
  }
  protoOf(IntIterator).h = function () {
    return this.k7();
  };
  function asReversed(_this__u8e3s4) {
    return new ReversedList(_this__u8e3s4);
  }
  function ReversedList$listIterator$1(this$0, $index) {
    this.m7_1 = this$0;
    this.l7_1 = this$0.o7_1.o(reversePositionIndex(this$0, $index));
  }
  protoOf(ReversedList$listIterator$1).g = function () {
    return this.l7_1.r2();
  };
  protoOf(ReversedList$listIterator$1).r2 = function () {
    return this.l7_1.g();
  };
  protoOf(ReversedList$listIterator$1).h = function () {
    return this.l7_1.t2();
  };
  protoOf(ReversedList$listIterator$1).s2 = function () {
    return reverseIteratorIndex(this.m7_1, this.l7_1.u2());
  };
  protoOf(ReversedList$listIterator$1).t2 = function () {
    return this.l7_1.h();
  };
  protoOf(ReversedList$listIterator$1).u2 = function () {
    return reverseIteratorIndex(this.m7_1, this.l7_1.s2());
  };
  protoOf(ReversedList$listIterator$1).j2 = function () {
    return this.l7_1.j2();
  };
  function ReversedList(delegate) {
    AbstractMutableList.call(this);
    this.o7_1 = delegate;
  }
  protoOf(ReversedList).i = function () {
    return this.o7_1.i();
  };
  protoOf(ReversedList).p = function (index) {
    return this.o7_1.p(reverseElementIndex(this, index));
  };
  protoOf(ReversedList).l2 = function (index) {
    return this.o7_1.l2(reverseElementIndex(this, index));
  };
  protoOf(ReversedList).p7 = function (index, element) {
    return this.o7_1.e2(reverseElementIndex(this, index), element);
  };
  protoOf(ReversedList).e2 = function (index, element) {
    return this.p7(index, element);
  };
  protoOf(ReversedList).q7 = function (index, element) {
    this.o7_1.z2(reversePositionIndex(this, index), element);
  };
  protoOf(ReversedList).z2 = function (index, element) {
    return this.q7(index, element);
  };
  protoOf(ReversedList).f = function () {
    return this.o(0);
  };
  protoOf(ReversedList).o = function (index) {
    return new ReversedList$listIterator$1(this, index);
  };
  function reverseElementIndex(_this__u8e3s4, index) {
    var tmp;
    if (0 <= index ? index <= get_lastIndex_3(_this__u8e3s4) : false) {
      tmp = get_lastIndex_3(_this__u8e3s4) - index | 0;
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('Element index ' + index + ' must be in range [' + numberRangeToNumber(0, get_lastIndex_3(_this__u8e3s4)).toString() + '].');
    }
    return tmp;
  }
  function reversePositionIndex(_this__u8e3s4, index) {
    var tmp;
    if (0 <= index ? index <= _this__u8e3s4.i() : false) {
      tmp = _this__u8e3s4.i() - index | 0;
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('Position index ' + index + ' must be in range [' + numberRangeToNumber(0, _this__u8e3s4.i()).toString() + '].');
    }
    return tmp;
  }
  function reverseIteratorIndex(_this__u8e3s4, index) {
    return get_lastIndex_3(_this__u8e3s4) - index | 0;
  }
  function compareBy(selectors) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(selectors.length > 0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var tmp = compareBy$lambda(selectors);
    return new sam$kotlin_Comparator$0_0(tmp);
  }
  function compareValues(a, b) {
    if (a == null)
      return b == null ? 0 : -1;
    if (b == null)
      return 1;
    return compareTo_0((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function compareValuesByImpl(a, b, selectors) {
    var inductionVariable = 0;
    var last = selectors.length;
    while (inductionVariable < last) {
      var fn = selectors[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var v1 = fn(a);
      var v2 = fn(b);
      var diff = compareValues(v1, v2);
      if (!(diff === 0))
        return diff;
    }
    return 0;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.r7_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).l6 = function (a, b) {
    return this.r7_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).a2 = function () {
    return this.r7_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function compareBy$lambda($selectors) {
    return function (a, b) {
      return compareValuesByImpl(a, b, $selectors);
    };
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.s7_1 = entries;
  }
  protoOf(EnumEntriesList).i = function () {
    return this.s7_1.length;
  };
  protoOf(EnumEntriesList).p = function (index) {
    Companion_instance_4.a3(index, this.s7_1.length);
    return this.s7_1[index];
  };
  protoOf(EnumEntriesList).t7 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.s7_1, element.r1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).j1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.t7(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Companion_7() {
    Companion_instance_7 = this;
    this.r_1 = new IntRange(1, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null) {
      Companion_instance_8;
      new Companion_7();
    }
    return Companion_instance_7;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_7();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).x7 = function () {
    return this.t_1;
  };
  protoOf(IntRange).y7 = function () {
    return this.u_1;
  };
  protoOf(IntRange).z7 = function () {
    if (this.u_1 === 2147483647) {
      // Inline function 'kotlin.error' call
      var message = 'Cannot return the exclusive upper bound of a range that includes MAX_VALUE.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return this.u_1 + 1 | 0;
  };
  protoOf(IntRange).a8 = function (value) {
    return this.t_1 <= value && value <= this.u_1;
  };
  protoOf(IntRange).b8 = function (value) {
    return this.a8(typeof value === 'number' ? value : THROW_CCE());
  };
  protoOf(IntRange).q = function () {
    return this.t_1 > this.u_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.q() && other.q() || (this.t_1 === other.t_1 && this.u_1 === other.u_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.q() ? -1 : imul(31, this.t_1) + this.u_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.t_1 + '..' + this.u_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.c8_1 = step;
    this.d8_1 = last;
    this.e8_1 = this.c8_1 > 0 ? first <= last : first >= last;
    this.f8_1 = this.e8_1 ? first : this.d8_1;
  }
  protoOf(IntProgressionIterator).g = function () {
    return this.e8_1;
  };
  protoOf(IntProgressionIterator).k7 = function () {
    var value = this.f8_1;
    if (value === this.d8_1) {
      if (!this.e8_1)
        throw NoSuchElementException_init_$Create$();
      this.e8_1 = false;
    } else {
      this.f8_1 = this.f8_1 + this.c8_1 | 0;
    }
    return value;
  };
  function Companion_8() {
  }
  protoOf(Companion_8).s = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.t_1 = start;
    this.u_1 = getProgressionLastElement(start, endInclusive, step);
    this.v_1 = step;
  }
  protoOf(IntProgression).f = function () {
    return new IntProgressionIterator(this.t_1, this.u_1, this.v_1);
  };
  protoOf(IntProgression).q = function () {
    return this.v_1 > 0 ? this.t_1 > this.u_1 : this.t_1 < this.u_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.q() && other.q() || (this.t_1 === other.t_1 && this.u_1 === other.u_1 && this.v_1 === other.v_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.q() ? -1 : imul(31, imul(31, this.t_1) + this.u_1 | 0) + this.v_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.v_1 > 0 ? '' + this.t_1 + '..' + this.u_1 + ' step ' + this.v_1 : '' + this.t_1 + ' downTo ' + this.u_1 + ' step ' + (-this.v_1 | 0);
  };
  function OpenEndRange() {
  }
  function rangeUntil(_this__u8e3s4, that) {
    return new OpenEndFloatRange(_this__u8e3s4, that);
  }
  function checkStepIsPositive(isPositive, step) {
    if (!isPositive)
      throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
  }
  function OpenEndFloatRange(start, endExclusive) {
    this.g8_1 = start;
    this.h8_1 = endExclusive;
  }
  protoOf(OpenEndFloatRange).x7 = function () {
    return this.g8_1;
  };
  protoOf(OpenEndFloatRange).z7 = function () {
    return this.h8_1;
  };
  protoOf(OpenEndFloatRange).i8 = function (value) {
    return value >= this.g8_1 && value < this.h8_1;
  };
  protoOf(OpenEndFloatRange).b8 = function (value) {
    return this.i8(typeof value === 'number' ? value : THROW_CCE());
  };
  protoOf(OpenEndFloatRange).q = function () {
    return !(this.g8_1 < this.h8_1);
  };
  protoOf(OpenEndFloatRange).equals = function (other) {
    var tmp;
    if (other instanceof OpenEndFloatRange) {
      tmp = this.q() && other.q() || (this.g8_1 === other.g8_1 && this.h8_1 === other.h8_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(OpenEndFloatRange).hashCode = function () {
    return this.q() ? -1 : imul(31, getNumberHashCode(this.g8_1)) + getNumberHashCode(this.h8_1) | 0;
  };
  protoOf(OpenEndFloatRange).toString = function () {
    return '' + this.g8_1 + '..<' + this.h8_1;
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.e(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.e(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.v5(element.x_1);
        else {
          _this__u8e3s4.e(toString_1(element));
        }
      }
    }
  }
  function digitToIntOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = digitOf(_this__u8e3s4, 10);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function contains_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_0(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.n(tmp$ret$2);
    }
    return destination;
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function get_lastIndex_4(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.n(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.i() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.n(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.x7(), range.y7() + 1 | 0));
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.v5(padChar);
      }
       while (!(i === last));
    sb.e(_this__u8e3s4);
    return sb;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_4(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_1(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_2(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.l8_1 < 0) {
      $this.j8_1 = 0;
      $this.m8_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.o8_1.r8_1 > 0) {
        $this.n8_1 = $this.n8_1 + 1 | 0;
        tmp_0 = $this.n8_1 >= $this.o8_1.r8_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.l8_1 > charSequenceLength($this.o8_1.p8_1);
      }
      if (tmp) {
        $this.m8_1 = numberRangeToNumber($this.k8_1, get_lastIndex_4($this.o8_1.p8_1));
        $this.l8_1 = -1;
      } else {
        var match = $this.o8_1.s8_1($this.o8_1.p8_1, $this.l8_1);
        if (match == null) {
          $this.m8_1 = numberRangeToNumber($this.k8_1, get_lastIndex_4($this.o8_1.p8_1));
          $this.l8_1 = -1;
        } else {
          var index = match.v8();
          var length = match.w8();
          $this.m8_1 = until($this.k8_1, index);
          $this.k8_1 = index + length | 0;
          $this.l8_1 = $this.k8_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.j8_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.o8_1 = this$0;
    this.j8_1 = -1;
    this.k8_1 = coerceIn(this$0.q8_1, 0, charSequenceLength(this$0.p8_1));
    this.l8_1 = this.k8_1;
    this.m8_1 = null;
    this.n8_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.j8_1 === -1) {
      calcNext(this);
    }
    if (this.j8_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.m8_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.m8_1 = null;
    this.j8_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).g = function () {
    if (this.j8_1 === -1) {
      calcNext(this);
    }
    return this.j8_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.p8_1 = input;
    this.q8_1 = startIndex;
    this.r8_1 = limit;
    this.s8_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).f = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function indexOf_2(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_4(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.t_1;
      var last_0 = indices.u_1;
      var step = indices.v_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.t_1;
      var last_1 = indices.u_1;
      var step_0 = indices.v_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function isBlank(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
        var element = charSequenceGet(_this__u8e3s4, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isWhitespace(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function _Duration___init__impl__kdtzql(rawValue) {
    return rawValue;
  }
  function _get_rawValue__5zfu4e($this) {
    return $this;
  }
  function _get_value__a43j40_0($this) {
    return shiftRight(_get_rawValue__5zfu4e($this), 1);
  }
  function isInNanos($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 0;
  }
  function isInMillis($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 1;
  }
  function _get_storageUnit__szjgha($this) {
    return isInNanos($this) ? DurationUnit_NANOSECONDS_getInstance() : DurationUnit_MILLISECONDS_getInstance();
  }
  function Companion_9() {
    Companion_instance_9 = this;
    this.x6_1 = _Duration___init__impl__kdtzql(new Long(0, 0));
    this.y6_1 = durationOfMillis(new Long(-1, 1073741823));
    this.z6_1 = durationOfMillis(new Long(1, -1073741824));
    this.a7_1 = new Long(-16162, 2147483647);
    this.b7_1 = _Duration___init__impl__kdtzql(new Long(-16162, 2147483647));
  }
  protoOf(Companion_9).x8 = function (rawValue) {
    // Inline function 'kotlin.apply' call
    var this_0 = new Duration(_Duration___init__impl__kdtzql(rawValue));
    var $this$apply = this_0.w6_1;
    // Inline function 'kotlin.time.durationAssertionsEnabled' call
    if (true) {
      if (isInNanos($this$apply)) {
        var containsArg = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(387905, -1073741824), containsArg) <= 0 ? compare(containsArg, new Long(-387905, 1073741823)) <= 0 : false))
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ns is out of nanoseconds range');
      } else {
        var tmp;
        // Inline function 'kotlin.time.isFiniteMillis' call
        var this_1 = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(1, -1073741824), this_1) < 0 && compare(this_1, new Long(-1, 1073741823)) < 0)) {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          var this_2 = _get_value__a43j40_0($this$apply);
          tmp = !(equalsLong(this_2, new Long(-1, 1073741823)) || equalsLong(this_2, new Long(1, -1073741824)));
        } else {
          tmp = false;
        }
        if (tmp)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is out of milliseconds range');
        var containsArg_0 = _get_value__a43j40_0($this$apply);
        if (compare(new Long(1108857478, -1074), containsArg_0) <= 0 ? compare(containsArg_0, new Long(-1108857478, 1073)) <= 0 : false)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is denormalized');
      }
    }
    return this_0.w6_1;
  };
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 == null)
      new Companion_9();
    return Companion_instance_9;
  }
  function Duration__unaryMinus_impl_x2k1y0($this) {
    var tmp = negate(_get_value__a43j40_0($this));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp$ret$0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    return durationOf(tmp, tmp$ret$0);
  }
  function Duration__plus_impl_yu9v8f($this, other) {
    var tmp;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp_0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    if (tmp_0 === (convertToInt(_get_rawValue__5zfu4e(other)) & 1)) {
      var tmp_1;
      if (isInNanos($this)) {
        tmp_1 = durationOfNanosNormalized(add(_get_value__a43j40_0($this), _get_value__a43j40_0(other)));
      } else {
        // Inline function 'kotlin.let' call
        var it = addMillisWithoutOverflow(_get_value__a43j40_0($this), _get_value__a43j40_0(other));
        var tmp_2;
        if (equalsLong(it, new Long(-16162, 2147483647))) {
          throw IllegalArgumentException_init_$Create$_0('Summing infinite durations of different signs yields an undefined result.');
        } else {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          if (equalsLong(it, new Long(-1, 1073741823)) || equalsLong(it, new Long(1, -1073741824))) {
            tmp_2 = durationOfMillis(it);
          } else {
            tmp_2 = durationOfMillisNormalized(it);
          }
        }
        tmp_1 = tmp_2;
      }
      tmp = tmp_1;
    } else {
      if (isInMillis($this)) {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0($this), _get_value__a43j40_0(other));
      } else {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0(other), _get_value__a43j40_0($this));
      }
    }
    return tmp;
  }
  function addValuesMixedRanges($this, thisMillis, otherNanos) {
    var otherMillis = nanosToMillis(otherNanos);
    var resultMillis = addMillisWithoutOverflow(thisMillis, otherMillis);
    var tmp;
    if (compare(new Long(1108857478, -1074), resultMillis) <= 0 ? compare(resultMillis, new Long(-1108857478, 1073)) <= 0 : false) {
      var otherNanoRemainder = subtract(otherNanos, millisToNanos(otherMillis));
      tmp = durationOfNanos(add(millisToNanos(resultMillis), otherNanoRemainder));
    } else {
      tmp = durationOfMillis(resultMillis);
    }
    return tmp;
  }
  function Duration__isNegative_impl_pbysfa($this) {
    return compare(_get_rawValue__5zfu4e($this), new Long(0, 0)) < 0;
  }
  function Duration__isInfinite_impl_tsn9y3($this) {
    return equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_9().y6_1)) || equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_9().z6_1));
  }
  function _Duration___get_absoluteValue__impl__vr7i6w($this) {
    return Duration__isNegative_impl_pbysfa($this) ? Duration__unaryMinus_impl_x2k1y0($this) : $this;
  }
  function Duration__compareTo_impl_pchp0f($this, other) {
    var compareBits = bitwiseXor(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(other));
    if (compare(compareBits, new Long(0, 0)) < 0 || (convertToInt(compareBits) & 1) === 0)
      return _get_rawValue__5zfu4e($this).z1(_get_rawValue__5zfu4e(other));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var r = tmp - (convertToInt(_get_rawValue__5zfu4e(other)) & 1) | 0;
    return Duration__isNegative_impl_pbysfa($this) ? -r | 0 : r;
  }
  function Duration__compareTo_impl_pchp0f_0($this, other) {
    return Duration__compareTo_impl_pchp0f($this.w6_1, other instanceof Duration ? other.w6_1 : THROW_CCE());
  }
  function _Duration___get_hoursComponent__impl__7hllxa($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeHours__impl__kb9f3j($this);
      var tmp$ret$0 = modulo(this_0, fromInt(24));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_minutesComponent__impl__ctvd8u($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeMinutes__impl__dognoh($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_secondsComponent__impl__if34a6($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeSeconds__impl__hpy7b3($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_nanosecondsComponent__impl__nh19kq($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else if (isInMillis($this)) {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _get_value__a43j40_0($this);
      var tmp$ret$0 = modulo(this_0, fromInt(1000));
      tmp = convertToInt(millisToNanos(tmp$ret$0));
    } else {
      var tmp0 = _get_value__a43j40_0($this);
      // Inline function 'kotlin.Long.rem' call
      var other = 1000000000;
      var tmp$ret$1 = modulo(tmp0, fromInt(other));
      tmp = convertToInt(tmp$ret$1);
    }
    return tmp;
  }
  function Duration__toLong_impl_shr43i($this, unit) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    return equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_9().y6_1)) ? new Long(-1, 2147483647) : equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_9().z6_1)) ? new Long(0, -2147483648) : convertDurationUnit_0(_get_value__a43j40_0($this), _get_storageUnit__szjgha($this), unit);
  }
  function _Duration___get_inWholeDays__impl__7bvpxz($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_DAYS_getInstance());
  }
  function _Duration___get_inWholeHours__impl__kb9f3j($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_HOURS_getInstance());
  }
  function _Duration___get_inWholeMinutes__impl__dognoh($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MINUTES_getInstance());
  }
  function _Duration___get_inWholeSeconds__impl__hpy7b3($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_SECONDS_getInstance());
  }
  function _Duration___get_inWholeMicroseconds__impl__8oe8vv($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MICROSECONDS_getInstance());
  }
  function Duration__toString_impl_8d916b($this) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    var tmp;
    if (equalsLong(tmp0_subject, new Long(0, 0))) {
      tmp = '0s';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_9().y6_1))) {
      tmp = 'Infinity';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_9().z6_1))) {
      tmp = '-Infinity';
    } else {
      var isNegative = Duration__isNegative_impl_pbysfa($this);
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$_0();
      if (isNegative) {
        this_0.v5(_Char___init__impl__6a9atx(45));
      }
      // Inline function 'kotlin.time.Duration.toComponents' call
      var this_1 = _Duration___get_absoluteValue__impl__vr7i6w($this);
      var tmp0 = _Duration___get_inWholeDays__impl__7bvpxz(this_1);
      var tmp2 = _Duration___get_hoursComponent__impl__7hllxa(this_1);
      var tmp4 = _Duration___get_minutesComponent__impl__ctvd8u(this_1);
      var tmp6 = _Duration___get_secondsComponent__impl__if34a6(this_1);
      var nanoseconds = _Duration___get_nanosecondsComponent__impl__nh19kq(this_1);
      var hasDays = !equalsLong(tmp0, new Long(0, 0));
      var hasHours = !(tmp2 === 0);
      var hasMinutes = !(tmp4 === 0);
      var hasSeconds = !(tmp6 === 0) || !(nanoseconds === 0);
      var components = 0;
      if (hasDays) {
        this_0.f6(tmp0).v5(_Char___init__impl__6a9atx(100));
        components = components + 1 | 0;
      }
      if (hasHours || (hasDays && (hasMinutes || hasSeconds))) {
        var _unary__edvuaz = components;
        components = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz > 0) {
          this_0.v5(_Char___init__impl__6a9atx(32));
        }
        this_0.e6(tmp2).v5(_Char___init__impl__6a9atx(104));
      }
      if (hasMinutes || (hasSeconds && (hasHours || hasDays))) {
        var _unary__edvuaz_0 = components;
        components = _unary__edvuaz_0 + 1 | 0;
        if (_unary__edvuaz_0 > 0) {
          this_0.v5(_Char___init__impl__6a9atx(32));
        }
        this_0.e6(tmp4).v5(_Char___init__impl__6a9atx(109));
      }
      if (hasSeconds) {
        var _unary__edvuaz_1 = components;
        components = _unary__edvuaz_1 + 1 | 0;
        if (_unary__edvuaz_1 > 0) {
          this_0.v5(_Char___init__impl__6a9atx(32));
        }
        if (!(tmp6 === 0) || hasDays || hasHours || hasMinutes) {
          appendFractional($this, this_0, tmp6, nanoseconds, 9, 's', false);
        } else if (nanoseconds >= 1000000) {
          appendFractional($this, this_0, nanoseconds / 1000000 | 0, nanoseconds % 1000000 | 0, 6, 'ms', false);
        } else if (nanoseconds >= 1000) {
          appendFractional($this, this_0, nanoseconds / 1000 | 0, nanoseconds % 1000 | 0, 3, 'us', false);
        } else
          this_0.e6(nanoseconds).u5('ns');
      }
      if (isNegative && components > 1) {
        this_0.g6(1, _Char___init__impl__6a9atx(40)).v5(_Char___init__impl__6a9atx(41));
      }
      tmp = this_0.toString();
    }
    return tmp;
  }
  function appendFractional($this, $receiver, whole, fractional, fractionalSize, unit, isoZeroes) {
    $receiver.e6(whole);
    if (!(fractional === 0)) {
      $receiver.v5(_Char___init__impl__6a9atx(46));
      var fracString = padStart(fractional.toString(), fractionalSize, _Char___init__impl__6a9atx(48));
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.text.indexOfLast' call
        var inductionVariable = charSequenceLength(fracString) - 1 | 0;
        if (0 <= inductionVariable)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            if (!(charSequenceGet(fracString, index) === _Char___init__impl__6a9atx(48))) {
              tmp$ret$0 = index;
              break $l$block;
            }
          }
           while (0 <= inductionVariable);
        tmp$ret$0 = -1;
      }
      var nonZeroDigits = tmp$ret$0 + 1 | 0;
      if (!isoZeroes && nonZeroDigits < 3) {
        // Inline function 'kotlin.text.appendRange' call
        $receiver.i6(fracString, 0, nonZeroDigits);
      } else {
        // Inline function 'kotlin.text.appendRange' call
        var endIndex = imul((nonZeroDigits + 2 | 0) / 3 | 0, 3);
        $receiver.i6(fracString, 0, endIndex);
      }
    }
    $receiver.u5(unit);
  }
  function Duration__hashCode_impl_u4exz6($this) {
    return $this.hashCode();
  }
  function Duration__equals_impl_ygj6w6($this, other) {
    if (!(other instanceof Duration))
      return false;
    var tmp0_other_with_cast = other.w6_1;
    if (!equalsLong($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function Duration(rawValue) {
    Companion_getInstance_9();
    this.w6_1 = rawValue;
  }
  protoOf(Duration).y8 = function (other) {
    return Duration__compareTo_impl_pchp0f(this.w6_1, other);
  };
  protoOf(Duration).d = function (other) {
    return Duration__compareTo_impl_pchp0f_0(this, other);
  };
  protoOf(Duration).toString = function () {
    return Duration__toString_impl_8d916b(this.w6_1);
  };
  protoOf(Duration).hashCode = function () {
    return Duration__hashCode_impl_u4exz6(this.w6_1);
  };
  protoOf(Duration).equals = function (other) {
    return Duration__equals_impl_ygj6w6(this.w6_1, other);
  };
  function durationOfMillis(normalMillis) {
    var tmp = Companion_getInstance_9();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalMillis, 1);
    var tmp$ret$0 = add(this_0, fromInt(1));
    return tmp.x8(tmp$ret$0);
  }
  function toDuration(_this__u8e3s4, unit) {
    var valueInNs = convertDurationUnit(_this__u8e3s4, unit, DurationUnit_NANOSECONDS_getInstance());
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(valueInNs)) {
      var message = 'Duration value cannot be NaN.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var nanos = roundToLong(valueInNs);
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      var millis = roundToLong(convertDurationUnit(_this__u8e3s4, unit, DurationUnit_MILLISECONDS_getInstance()));
      tmp = durationOfMillisNormalized(millis);
    }
    return tmp;
  }
  function durationOf(normalValue, unitDiscriminator) {
    var tmp = Companion_getInstance_9();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalValue, 1);
    var tmp$ret$0 = add(this_0, fromInt(unitDiscriminator));
    return tmp.x8(tmp$ret$0);
  }
  function durationOfNanosNormalized(nanos) {
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      tmp = durationOfMillis(nanosToMillis(nanos));
    }
    return tmp;
  }
  function addMillisWithoutOverflow(_this__u8e3s4, other) {
    var tmp;
    // Inline function 'kotlin.time.isInfiniteMillis' call
    if (equalsLong(_this__u8e3s4, new Long(-1, 1073741823)) || equalsLong(_this__u8e3s4, new Long(1, -1073741824))) {
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.time.isFiniteMillis' call
      if (compare(new Long(1, -1073741824), other) < 0 && compare(other, new Long(-1, 1073741823)) < 0) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.time.sameSign' call
        tmp_1 = compare(bitwiseXor(_this__u8e3s4, other), new Long(0, 0)) >= 0;
      }
      if (tmp_1) {
        tmp_0 = _this__u8e3s4;
      } else {
        tmp_0 = new Long(-16162, 2147483647);
      }
      tmp = tmp_0;
    } else {
      // Inline function 'kotlin.time.isInfiniteMillis' call
      if (equalsLong(other, new Long(-1, 1073741823)) || equalsLong(other, new Long(1, -1073741824))) {
        tmp = other;
      } else {
        tmp = coerceIn_1(add(_this__u8e3s4, other), new Long(1, -1073741824), new Long(-1, 1073741823));
      }
    }
    return tmp;
  }
  function durationOfMillisNormalized(millis) {
    var tmp;
    if (compare(new Long(1108857478, -1074), millis) <= 0 ? compare(millis, new Long(-1108857478, 1073)) <= 0 : false) {
      tmp = durationOfNanos(millisToNanos(millis));
    } else {
      tmp = durationOfMillis(coerceIn_1(millis, new Long(1, -1073741824), new Long(-1, 1073741823)));
    }
    return tmp;
  }
  function nanosToMillis(nanos) {
    // Inline function 'kotlin.Long.div' call
    return divide(nanos, fromInt(1000000));
  }
  function millisToNanos(millis) {
    // Inline function 'kotlin.Long.times' call
    return multiply(millis, fromInt(1000000));
  }
  function durationOfNanos(normalNanos) {
    return Companion_getInstance_9().x8(shiftLeft(normalNanos, 1));
  }
  function _ValueTimeMark___init__impl__uyfl2m(reading) {
    return reading;
  }
  function _ValueTimeMark___get_reading__impl__5qz8rd($this) {
    return $this;
  }
  function ValueTimeMark__elapsedNow_impl_eonqvs($this) {
    return MonotonicTimeSource_getInstance().s6($this);
  }
  function ValueTimeMark__minus_impl_f87sko($this, other) {
    if (!(other instanceof ValueTimeMark))
      throw IllegalArgumentException_init_$Create$_0('Subtracting or comparing time marks from different time sources is not possible: ' + ValueTimeMark__toString_impl_ow3ax6($this) + ' and ' + toString_1(other));
    return ValueTimeMark__minus_impl_f87sko_0($this, other.z8_1);
  }
  function ValueTimeMark__minus_impl_f87sko_0($this, other) {
    return MonotonicTimeSource_getInstance().t6($this, other);
  }
  function ValueTimeMark__toString_impl_ow3ax6($this) {
    return 'ValueTimeMark(reading=' + toString_1($this) + ')';
  }
  function ValueTimeMark__hashCode_impl_oduu93($this) {
    return hashCode_0($this);
  }
  function ValueTimeMark__equals_impl_uc54jh($this, other) {
    if (!(other instanceof ValueTimeMark))
      return false;
    var tmp0_other_with_cast = other.z8_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ValueTimeMark__compareTo_impl_uoccns($this, other) {
    return $this.a9((!(other == null) ? isInterface(other, ComparableTimeMark) : false) ? other : THROW_CCE());
  }
  function ValueTimeMark(reading) {
    this.z8_1 = reading;
  }
  protoOf(ValueTimeMark).b9 = function (other) {
    return ValueTimeMark__minus_impl_f87sko(this.z8_1, other);
  };
  protoOf(ValueTimeMark).toString = function () {
    return ValueTimeMark__toString_impl_ow3ax6(this.z8_1);
  };
  protoOf(ValueTimeMark).hashCode = function () {
    return ValueTimeMark__hashCode_impl_oduu93(this.z8_1);
  };
  protoOf(ValueTimeMark).equals = function (other) {
    return ValueTimeMark__equals_impl_uc54jh(this.z8_1, other);
  };
  protoOf(ValueTimeMark).d = function (other) {
    return ValueTimeMark__compareTo_impl_uoccns(this, other);
  };
  function Monotonic() {
  }
  protoOf(Monotonic).q6 = function () {
    return MonotonicTimeSource_getInstance().q6();
  };
  protoOf(Monotonic).toString = function () {
    return toString_1(MonotonicTimeSource_getInstance());
  };
  var Monotonic_instance;
  function Monotonic_getInstance() {
    return Monotonic_instance;
  }
  function ComparableTimeMark() {
  }
  function UnsafeLazyImpl(initializer) {
    this.c9_1 = initializer;
    this.d9_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).m1 = function () {
    if (this.d9_1 === UNINITIALIZED_VALUE_instance) {
      this.d9_1 = ensureNotNull(this.c9_1)();
      this.c9_1 = null;
    }
    return this.d9_1;
  };
  protoOf(UnsafeLazyImpl).e9 = function () {
    return !(this.d9_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.e9() ? toString_0(this.m1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.t8_1 = first;
    this.u8_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.t8_1) + ', ' + toString_0(this.u8_1) + ')';
  };
  protoOf(Pair).v8 = function () {
    return this.t8_1;
  };
  protoOf(Pair).w8 = function () {
    return this.u8_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.t8_1 == null ? 0 : hashCode_0(this.t8_1);
    result = imul(result, 31) + (this.u8_1 == null ? 0 : hashCode_0(this.u8_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.t8_1, other.t8_1))
      return false;
    if (!equals(this.u8_1, other.u8_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function _get_clocked__i1dz7g($this) {
    return $this.i9_1 > 0 && !$this.r9_1.equals(Phase_HOME_getInstance()) && $this.g9_1.za('clock', true);
  }
  function seconds($this) {
    // Inline function 'kotlin.math.ceil' call
    var x = $this.j9_1;
    var tmp$ret$0 = Math.ceil(x);
    return numberToInt(tmp$ret$0);
  }
  function shelf($this, m) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.p9_1;
    var value = this_0.o1(m);
    var tmp;
    if (value == null) {
      var answer = new Shelf($this.q9_1(m));
      this_0.j3(m, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function index($this, m, n) {
    var t = $this.ab(m);
    var tmp;
    if (n <= t) {
      tmp = n - 1 | 0;
    } else {
      var from = t / 3 | 0;
      tmp = from + (((n - t | 0) - 1 | 0) % (t - from | 0) | 0) | 0;
    }
    return tmp;
  }
  function _get_helps__goj5mp($this) {
    var tmp0 = $this.u9_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (contains_0('xphf', charCodeAt(element, 0))) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    return tmp$ret$0;
  }
  function line($this, k) {
    var t = new Tangle(k);
    var o = ArrayList_init_$Create$();
    $l$loop: while (!t.ib() && o.i() < 60) {
      var tmp0_elvis_lhs = Untier_instance.jb(t, 40);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var m = tmp;
      t.mb(m.kb_1, m.lb_1);
      t.nb();
      o.n(to(m.kb_1, m.lb_1));
    }
    return o;
  }
  function show($this, p, scenery, cut) {
    cut = cut === VOID ? true : cut;
    $this.ma_1 = p;
    $this.h9_1.xe(p, scenery, cut);
  }
  function demo($this, p) {
    $this.fa_1 = 0.5;
    if (p.ze() || p.af()) {
      $this.ye($this.s9_1);
      return Unit_instance;
    }
    var tmp0_elvis_lhs = $this.na_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var d = tmp;
    if (!p.bf()) {
      $this.fa_1 = 0.12;
      return Unit_instance;
    }
    if (d.q()) {
      $this.ye($this.s9_1);
      return Unit_instance;
    }
    $this.na_1 = drop(d, 1);
    var _destruct__k2r9zo = d.p(0);
    var a = _destruct__k2r9zo.v8();
    var b = _destruct__k2r9zo.w8();
    if (p instanceof KnotPlay) {
      p.wi(a, b);
    } else {
      if (p instanceof CargoPlay) {
        p.ag(a);
      }
    }
  }
  function resume($this, m, n, s) {
    var f = split(s, charArrayOf([_Char___init__impl__6a9atx(58)]));
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp;
    if (0 <= 2 ? 2 < f.i() : false) {
      tmp = f.p(2);
    } else {
      tmp = '';
    }
    var tmp_0 = tmp;
    var tmp0_safe_receiver = getOrNull_0(f, 4);
    var tmp_1;
    if (tmp0_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.text.toFloatOrNull' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_1 = toDoubleOrNull(tmp0_safe_receiver);
    }
    var tmp_2 = tmp_1;
    var tmp1_safe_receiver = getOrNull_0(f, 5);
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : toIntOrNull(tmp1_safe_receiver);
    $this.xi(m, n, tmp_0, tmp_2, tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs);
  }
  function leave($this) {
    var p = $this.ma_1;
    var tmp;
    if ($this.r9_1.equals(Phase_PLAY_getInstance())) {
      var tmp_0;
      var tmp_1;
      if (p instanceof KnotPlay) {
        tmp_1 = p.cg_1.ib();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = true;
      } else {
        var tmp_2;
        if (p instanceof CargoPlay) {
          tmp_2 = p.df_1.ib();
        } else {
          tmp_2 = false;
        }
        tmp_0 = tmp_2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    if (tmp) {
      win($this, VOID, true);
    } else {
      $this.hj();
    }
  }
  function build($this, m, i, past) {
    $this.u9_1.r3();
    if (m.equals(Mode_CARGO_getInstance())) {
      var l = new Loading(shelf($this, m).ok(i));
      var _iterator__ex2g4s = past.f();
      $l$loop: while (_iterator__ex2g4s.g()) {
        var a = _iterator__ex2g4s.h();
        var tmp0_elvis_lhs = toIntOrNull(substring_0(a, 1));
        var v = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
        var tmp1_subject = charCodeAt(a, 0);
        var tmp;
        if (tmp1_subject === _Char___init__impl__6a9atx(97) || tmp1_subject === _Char___init__impl__6a9atx(102)) {
          var tmp_0;
          if (0 <= v ? v <= (l.zi_1.length - 1 | 0) : false) {
            // Inline function 'kotlin.let' call
            var it = l.qk(v, charCodeAt(a, 0) === _Char___init__impl__6a9atx(102));
            tmp_0 = it.equals(Tap_BOAT_getInstance()) || it.equals(Tap_HOOK_getInstance());
          } else {
            tmp_0 = false;
          }
          tmp = tmp_0;
        } else if (tmp1_subject === _Char___init__impl__6a9atx(104)) {
          l.pk();
          tmp = true;
        } else {
          tmp = false;
        }
        var ok = tmp;
        if (!ok)
          break $l$loop;
        $this.u9_1.n(a);
      }
      $this.ma_1 = new CargoPlay(l.yi_1, l);
    } else {
      var t = new Tangle(shelf($this, m).kj(i));
      var _iterator__ex2g4s_0 = past.f();
      $l$loop_0: while (_iterator__ex2g4s_0.g()) {
        var a_0 = _iterator__ex2g4s_0.h();
        var tmp2_elvis_lhs = toIntOrNull(substring_0(a_0, 1));
        var v_0 = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
        var tmp3_subject = charCodeAt(a_0, 0);
        var tmp_1;
        if (tmp3_subject === _Char___init__impl__6a9atx(97)) {
          var tmp_2;
          if ((v_0 / 256 | 0) < t.bb_1.hk() && (v_0 % 256 | 0) < t.bb_1.pj_1.nk()) {
            // Inline function 'kotlin.also' call
            var this_0 = t.gk(v_0 / 256 | 0, v_0 % 256 | 0);
            if (this_0) {
              t.mb(v_0 / 256 | 0, v_0 % 256 | 0);
              t.nb();
            }
            tmp_2 = this_0;
          } else {
            tmp_2 = false;
          }
          tmp_1 = tmp_2;
        } else if (tmp3_subject === _Char___init__impl__6a9atx(120)) {
          var tmp_3;
          if (0 <= v_0 ? v_0 < t.bb_1.fk() : false) {
            // Inline function 'kotlin.also' call
            var this_1 = t.fb_1[v_0];
            if (this_1) {
              t.mj(v_0);
              t.nb();
            }
            tmp_3 = this_1;
          } else {
            tmp_3 = false;
          }
          tmp_1 = tmp_3;
        } else if (tmp3_subject === _Char___init__impl__6a9atx(112)) {
          tmp_1 = t.lj();
        } else {
          tmp_1 = false;
        }
        var ok_0 = tmp_1;
        if (!ok_0)
          break $l$loop_0;
        $this.u9_1.n(a_0);
      }
      $this.ma_1 = new KnotPlay(t.bb_1, t);
    }
  }
  function clear($this) {
    $this.h9_1.mc_1 = false;
    $this.v9_1 = null;
    $this.z9_1 = Note_NONE_getInstance();
    $this.ca_1 = false;
    $this.ga_1 = 0.0;
    $this.ea_1 = null;
    $this.h9_1.kc_1 = -1;
    $this.h9_1.lc_1 = -1;
    $this.w9_1 = 0;
    $this.x9_1 = 0;
    $this.y9_1 = false;
    $this.oa_1 = false;
    $this.k9_1 = false;
    $this.i9_1 = 0;
    $this.j9_1 = 0.0;
    $this.l9_1 = 0;
    $this.m9_1 = 0;
  }
  function grab($this, x, y) {
    if (!$this.r9_1.equals(Phase_PLAY_getInstance()) || $this.o9_1 > 0.0)
      return false;
    $this.oa_1 = true;
    $this.ra_1 = false;
    $this.sa_1 = false;
    $this.pa_1 = x;
    $this.qa_1 = y;
    var p = $this.ma_1;
    if (p instanceof KnotPlay) {
      if ($this.h9_1.mc_1)
        return true;
      var g = $this.h9_1.rk(x, y, 0.5 + 0.25);
      var f = $this.h9_1.rk(x, y, 0.5);
      if (p.li_1 >= 0) {
        var h = p.sk(f[0], f[1]);
        var q = p.tk(g[0], g[1]);
        if (h >= 0 && h === p.cg_1.db_1[p.li_1]) {
          $this.sa_1 = true;
          return true;
        }
        moved($this, p, p.uk(h >= 0 ? h : q >= 0 ? p.cg_1.db_1[q] : -1));
        return true;
      }
      var q_0 = p.tk(g[0], g[1]);
      if (q_0 < 0) {
        var h_0 = p.sk(f[0], f[1]);
        if (h_0 >= 0 && p.bg_1.yj_1[h_0] === 255 && !p.cg_1.wk(h_0)) {
          $this.vk(Tool_PEG_getInstance());
        }
        return false;
      }
      switch (p.xk(q_0).r1_1) {
        case 4:
          var tmp = Note_FROZEN_getInstance();
          // Inline function 'kotlin.collections.maxOf' call

          var this_0 = p.bg_1.ek_1[q_0];
          // Inline function 'kotlin.collections.isEmpty' call

          if (this_0.length === 0)
            throw NoSuchElementException_init_$Create$();
          var it = this_0[0];
          var maxValue = p.bg_1.xj_1[it];
          var inductionVariable = 1;
          var last = get_lastIndex_0(this_0);
          if (inductionVariable <= last)
            do {
              var i = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var it_0 = this_0[i];
              var v = p.bg_1.xj_1[it_0];
              if (compareTo_0(maxValue, v) < 0) {
                maxValue = v;
              }
            }
             while (!(i === last));
          var tmp$ret$0 = maxValue;
          say($this, tmp, tmp$ret$0 - p.cg_1.gb_1 | 0);
          break;
        case 5:
          say($this, Note_FIXED_getInstance());
          break;
        default:
          break;
      }
      return p.li_1 >= 0;
    } else {
      if (p instanceof CargoPlay)
        return true;
      else {
        return false;
      }
    }
  }
  function moved($this, p, r) {
    switch (r.r1_1) {
      case 2:
        var s = ensureNotNull(p.qi_1);
        did($this, 'a' + (imul(s.yk_1, 256) + s.zk_1 | 0));
        var tmp;
        if (p.ri_1) {
          var _unary__edvuaz = $this.ua_1;
          $this.ua_1 = _unary__edvuaz + 1 | 0;
          tmp = _unary__edvuaz < 3;
        } else {
          tmp = false;
        }

        if (tmp) {
          say($this, Note_HOOKED_getInstance());
        }

        break;
      case 4:
        say($this, Note_FROZEN_getInstance());
        break;
      case 5:
        say($this, Note_FIXED_getInstance());
        break;
      case 6:
        say($this, Note_SHORT_getInstance());
        break;
      default:
        $this.al();
        break;
    }
  }
  function load($this, p, i) {
    if ($this.h9_1.mc_1) {
      if (!p.bf()) {
        say($this, Note_WAIT_getInstance());
        return Unit_instance;
      }
      var r = p.qk(i, true);
      if (r.equals(Tap_BOAT_getInstance()) || r.equals(Tap_HOOK_getInstance())) {
        $this.h9_1.mc_1 = false;
        $this.g9_1.bl(Tool_LIFT_getInstance(), -1);
        did($this, 'f' + i);
      } else if (r.equals(Tap_FULL_getInstance())) {
        say($this, Note_FULL_getInstance());
      }
      return Unit_instance;
    }
    switch (p.ag(i).r1_1) {
      case 0:
      case 1:
        did($this, 'a' + i);
        break;
      case 4:
        say($this, Note_FULL_getInstance());
        break;
      case 3:
        say($this, Note_FROZEN_getInstance(), p.cf_1.jl_1[i] - p.df_1.aj_1 | 0);
        break;
      case 2:
        var _unary__edvuaz = $this.ta_1;
        $this.ta_1 = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz < 3) {
          say($this, Note_COVERED_getInstance());
        }

        break;
      default:
        break;
    }
  }
  function did($this, a) {
    $this.u9_1.n(a);
    $this.k9_1 = true;
    unhint($this);
    $this.fa_1 = 0.5;
    $this.hj();
    $this.al();
  }
  function unhint($this) {
    $this.ea_1 = null;
    $this.h9_1.kc_1 = -1;
    $this.h9_1.lc_1 = -1;
  }
  function say($this, n, v) {
    v = v === VOID ? 0 : v;
    $this.z9_1 = n;
    $this.aa_1 = v;
    $this.ba_1 = $this.ba_1 + 1 | 0;
    $this.al();
  }
  function offer($this, t) {
    $this.v9_1 = t;
    $this.al();
  }
  function undone($this) {
    var tmp0 = $this.u9_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfLast' call
      var iterator = tmp0.o(tmp0.i());
      while (iterator.r2()) {
        var it = iterator.t2();
        if (!(charCodeAt(it, 0) === _Char___init__impl__6a9atx(112)) && !(charCodeAt(it, 0) === _Char___init__impl__6a9atx(104))) {
          tmp$ret$0 = iterator.s2();
          break $l$block;
        }
      }
      tmp$ret$0 = -1;
    }
    var i = tmp$ret$0;
    if (i >= 0) {
      $this.u9_1.l2(i);
    }
    unhint($this);
    $this.hj();
    $this.al();
  }
  function rebuilt($this) {
    var tmp0 = $this.u9_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfLast' call
      var iterator = tmp0.o(tmp0.i());
      while (iterator.r2()) {
        var it = iterator.t2();
        if (!(charCodeAt(it, 0) === _Char___init__impl__6a9atx(112)) && !(charCodeAt(it, 0) === _Char___init__impl__6a9atx(104))) {
          tmp$ret$0 = iterator.s2();
          break $l$block;
        }
      }
      tmp$ret$0 = -1;
    }
    var i = tmp$ret$0;
    if (i < 0)
      return Unit_instance;
    // Inline function 'kotlin.collections.filterIndexed' call
    var tmp0_0 = toList($this.u9_1);
    // Inline function 'kotlin.collections.filterIndexedTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s = tmp0_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      if (!(checkIndexOverflow(_unary__edvuaz) === i)) {
        destination.n(item);
      }
    }
    var a = destination;
    build($this, $this.s9_1, index($this, $this.s9_1, $this.t9_1), a);
    show($this, ensureNotNull($this.ma_1), $this.g9_1.ol($this.s9_1, $this.t9_1), false);
    ensureNotNull($this.ma_1).pl().xl(Cue_UNDO_getInstance());
    unhint($this);
    $this.hj();
    $this.al();
  }
  function canPeg($this) {
    var tmp = $this.ma_1;
    var tmp0_safe_receiver = tmp instanceof KnotPlay ? tmp : null;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cg_1;
    var tmp_0;
    if (tmp1_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = tmp1_safe_receiver.yl() > 0;
    }
    var tmp2_elvis_lhs = tmp_0;
    return tmp2_elvis_lhs == null ? false : tmp2_elvis_lhs;
  }
  function canHook($this) {
    var tmp = $this.ma_1;
    var tmp0_safe_receiver = tmp instanceof CargoPlay ? tmp : null;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = tmp0_safe_receiver.zl() < 8;
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
  function think($this, found) {
    var e = $this.da_1;
    var size = $this.u9_1.i();
    var done = Game$think$lambda(e, $this, size, found);
    $this.ca_1 = true;
    $this.al();
    var p = $this.ma_1;
    if (p instanceof KnotPlay) {
      var t = p.cg_1.am();
      $this.f9_1.bm(Game$think$lambda_0(t), done);
    } else {
      if (p instanceof CargoPlay) {
        var l = p.df_1.am();
        $this.f9_1.bm(Game$think$lambda_1(l), done);
      } else {
        $this.ca_1 = false;
      }
    }
  }
  function tick($this, dt) {
    var tmp0_elvis_lhs = $this.ma_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!$this.r9_1.equals(Phase_HOME_getInstance())) {
      var inductionVariable = 0;
      var last = p.pl().wl_1;
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          $this.f9_1.cm(p.pl().ql_1[i], p.pl().ul_1[i], p.pl().vl_1[i]);
        }
         while (inductionVariable < last);
    }
    $this.fa_1 = $this.fa_1 - dt;
    $this.o9_1 = $this.o9_1 - dt;
    if ($this.r9_1.equals(Phase_HOME_getInstance())) {
      if ($this.fa_1 <= 0.0) {
        demo($this, p);
      }
      return Unit_instance;
    }
    if (!$this.r9_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    if (p.ze()) {
      if (!$this.n9_1) {
        win($this);
      }
      return Unit_instance;
    }
    var tmp_0;
    if (_get_clocked__i1dz7g($this) && $this.k9_1 && !$this.n9_1 && !$this.ca_1 && $this.v9_1 == null) {
      var tmp_1;
      if (p instanceof KnotPlay) {
        tmp_1 = p.cg_1.ib();
      } else {
        tmp_1 = false;
      }
      tmp_0 = !tmp_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var was = seconds($this);
      $this.j9_1 = $this.j9_1 - dt;
      if ($this.j9_1 <= 0.0) {
        late($this, p);
        return Unit_instance;
      }
      var now = seconds($this);
      if (!(now === was)) {
        if (now <= 10) {
          $this.f9_1.cm(Cue_TICK_getInstance(), 0, now);
        }
        $this.al();
      }
    }
    if (p.af()) {
      $this.ga_1 = $this.ga_1 + dt;
      if ($this.ga_1 > 0.7 && !$this.h9_1.mc_1 && $this.v9_1 == null) {
        $this.r9_1 = Phase_STUCK_getInstance();
        $this.f9_1.cm(Cue_STUCK_getInstance(), 0, 0.0);
        $this.al();
      }
    } else
      $this.ga_1 = 0.0;
    if ($this.r9_1.equals(Phase_PLAY_getInstance()) && $this.fa_1 <= 0.0 && p.bf() && !p.af() && !$this.oa_1) {
      if ($this.ka_1) {
        $this.fa_1 = 0.2;
        if (p instanceof CargoPlay) {
          load($this, p, $this.ha_1.em(p.of_1.i()));
        } else {
          if (p instanceof KnotPlay) {
            // Inline function 'kotlin.also' call
            if (p.wi($this.ha_1.em(p.mg_1.i()), $this.ha_1.em(p.fg_1))) {
              did($this, 'a' + (imul(ensureNotNull(p.qi_1).yk_1, 256) + ensureNotNull(p.qi_1).zk_1 | 0));
            }
          }
        }
      } else if ($this.ia_1 && $this.u9_1.i() < $this.ja_1 || $this.la_1 > 0.0) {
        $this.fa_1 = $this.ia_1 ? 0.35 : $this.la_1;
        step_0($this, p);
      } else if ($this.t9_1 === 1 && $this.h9_1.kc_1 < 0 && !$this.ca_1 && !$this.h9_1.mc_1) {
        think($this, Game$tick$lambda);
      }
    }
    var d = progress($this);
    if (!(d === $this.va_1)) {
      $this.va_1 = d;
      $this.al();
    }
  }
  function late($this, p) {
    $this.j9_1 = 0.0;
    $this.k9_1 = false;
    $this.oa_1 = false;
    $this.h9_1.mc_1 = false;
    var tmp;
    if (p instanceof KnotPlay) {
      tmp = p.li_1 >= 0;
    } else {
      tmp = false;
    }
    if (tmp) {
      p.fm();
    }
    unhint($this);
    $this.r9_1 = Phase_LATE_getInstance();
    $this.hj();
    $this.f9_1.cm(Cue_STUCK_getInstance(), 0, 0.0);
    $this.al();
  }
  function step_0($this, p) {
    if ($this.ca_1)
      return Unit_instance;
    var h = $this.ea_1;
    if (h == null) {
      $this.fa_1 = 0.0;
      think($this, Game$step$lambda);
      return Unit_instance;
    }
    if (p instanceof KnotPlay) {
      if (p.wi(h.t8_1, h.u8_1)) {
        did($this, 'a' + (imul(h.t8_1, 256) + h.u8_1 | 0));
      } else {
        unhint($this);
      }
    } else {
      if (p instanceof CargoPlay) {
        load($this, p, h.t8_1);
        unhint($this);
      }
    }
  }
  function moves($this) {
    var tmp0 = $this.u9_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (charCodeAt(element, 0) === _Char___init__impl__6a9atx(97)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    return tmp$ret$0;
  }
  function win($this, gave, quiet) {
    gave = gave === VOID ? 0 : gave;
    quiet = quiet === VOID ? false : quiet;
    $this.r9_1 = Phase_WON_getInstance();
    var p = ensureNotNull($this.ma_1);
    var tmp = $this;
    var tmp_0;
    if (gave > 0) {
      tmp_0 = gave;
    } else {
      if (p instanceof KnotPlay) {
        tmp_0 = Stars_instance.gm(moves($this), p.bg_1.vj_1, _get_helps__goj5mp($this) > 0);
      } else {
        if (_get_helps__goj5mp($this) === 0) {
          tmp_0 = 3;
        } else {
          if (_get_helps__goj5mp($this) <= 2) {
            tmp_0 = 2;
          } else {
            tmp_0 = 1;
          }
        }
      }
    }
    tmp.w9_1 = tmp_0;
    var h = $this.hm($this.s9_1, $this.t9_1);
    $this.m9_1 = _get_clocked__i1dz7g($this) ? Clock_instance.jm($this.j9_1, $this.i9_1, h) : 0;
    var tmp_1 = $this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_1.x9_1 = ((new Int32Array([20, 35, 60]))[h] + imul($this.w9_1, 2) | 0) + $this.m9_1 | 0;
    var _receiver__tnumb7 = $this.g9_1;
    _receiver__tnumb7.lm(_receiver__tnumb7.km() + $this.x9_1 | 0);
    $this.g9_1.mm($this.s9_1, $this.t9_1, $this.w9_1);
    $this.g9_1.nm($this.s9_1, $this.t9_1, null);
    unhint($this);
    p.pl().wl_1 = 0;
    if (!quiet) {
      $this.h9_1.om();
      $this.f9_1.cm(Cue_WIN_getInstance(), 0, $this.w9_1);
    }
    $this.al();
  }
  function progress($this) {
    var p = $this.ma_1;
    var tmp;
    if (p instanceof KnotPlay) {
      tmp = p.pm() ? coerceAtLeast(whole($this) - p.pi_1 | 0, 0) : p.cg_1.gb_1;
    } else {
      if (p instanceof CargoPlay) {
        tmp = p.df_1.aj_1;
      } else {
        tmp = 0;
      }
    }
    return tmp;
  }
  function whole($this) {
    var p = $this.ma_1;
    var tmp;
    if (p instanceof KnotPlay) {
      var tmp_0;
      if (p.pm()) {
        if (!($this.xa_1 === p.bg_1)) {
          $this.xa_1 = p.bg_1;
          $this.wa_1 = (new Tangle(p.bg_1)).qm();
        }
        tmp_0 = $this.wa_1;
      } else {
        tmp_0 = p.bg_1.fk();
      }
      tmp = tmp_0;
    } else {
      if (p instanceof CargoPlay) {
        tmp = p.cf_1.fk();
      } else {
        tmp = 1;
      }
    }
    return tmp;
  }
  function Companion_10() {
    Companion_instance_10 = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.rm_1 = new Int32Array([9, 13, 17, 21, 24]);
    this.sm_1 = 0.32;
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null)
      new Companion_10();
    return Companion_instance_10;
  }
  function Game$tick$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      tick(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 0, 'tick', [p0]);
  }
  function Game$read$lambda($file) {
    return function (m) {
      return $file(m.vm_1 + '.bin');
    };
  }
  function Game$home$lambda($g) {
    return function () {
      var tmp0_safe_receiver = Loader_instance.wm(new Loading($g));
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0_safe_receiver, 10));
        var _iterator__ex2g4s = tmp0_safe_receiver.f();
        while (_iterator__ex2g4s.g()) {
          var item = _iterator__ex2g4s.h();
          var tmp$ret$2 = to(item, -1);
          destination.n(tmp$ret$2);
        }
        tmp = destination;
      }
      var tmp1_elvis_lhs = tmp;
      return tmp1_elvis_lhs == null ? emptyList() : tmp1_elvis_lhs;
    };
  }
  function Game$home$lambda_0($e, this$0) {
    return function (it) {
      var tmp;
      if ($e === this$0.da_1) {
        this$0.na_1 = it;
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$home$lambda_1(this$0, $k) {
    return function () {
      return line(this$0, $k);
    };
  }
  function Game$home$lambda_2($e, this$0) {
    return function (it) {
      var tmp;
      if ($e === this$0.da_1) {
        this$0.na_1 = it;
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$tool$lambda(this$0) {
    return function () {
      this$0.g9_1.bl(Tool_HINT_getInstance(), -1);
      return Unit_instance;
    };
  }
  function Game$think$lambda($e, this$0, $size, $found) {
    return function (h) {
      var tmp;
      if ($e === this$0.da_1) {
        this$0.ca_1 = false;
        if (h.t8_1 >= 0 && this$0.r9_1.equals(Phase_PLAY_getInstance()) && $size === this$0.u9_1.i()) {
          this$0.ea_1 = h;
          this$0.h9_1.kc_1 = h.t8_1;
          this$0.h9_1.lc_1 = h.u8_1;
          $found();
        }
        this$0.al();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$think$lambda_0($t) {
    return function () {
      var tmp0_safe_receiver = Untier_instance.xm($t);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = to(tmp0_safe_receiver.kb_1, tmp0_safe_receiver.lb_1);
      }
      var tmp1_elvis_lhs = tmp;
      return tmp1_elvis_lhs == null ? to(-1, -1) : tmp1_elvis_lhs;
    };
  }
  function Game$think$lambda_1($l) {
    return function () {
      return to(Loader_instance.ym($l), -1);
    };
  }
  function Game$tick$lambda() {
    return Unit_instance;
  }
  function Game$step$lambda() {
    return Unit_instance;
  }
  function Game(vault, file, mesh, gpu, host) {
    Companion_getInstance_10();
    this.f9_1 = host;
    this.g9_1 = new Save(vault);
    var tmp = this;
    tmp.h9_1 = new Scene(gpu, mesh, Game$tick$ref(this));
    this.zm();
    this.i9_1 = 0;
    this.j9_1 = 0.0;
    this.k9_1 = false;
    this.l9_1 = 0;
    this.m9_1 = 0;
    this.n9_1 = false;
    this.o9_1 = 0.0;
    this.p9_1 = HashMap_init_$Create$();
    var tmp_0 = this;
    tmp_0.q9_1 = Game$read$lambda(file);
    this.r9_1 = Phase_HOME_getInstance();
    this.s9_1 = Mode_UNTIE_getInstance();
    this.t9_1 = 1;
    this.u9_1 = ArrayList_init_$Create$();
    this.v9_1 = null;
    this.w9_1 = 0;
    this.x9_1 = 0;
    this.y9_1 = false;
    this.z9_1 = Note_NONE_getInstance();
    this.aa_1 = 0;
    this.ba_1 = 0;
    this.ca_1 = false;
    this.da_1 = 0;
    this.ea_1 = null;
    this.fa_1 = 0.0;
    this.ga_1 = 0.0;
    this.ha_1 = new SplittableRandom(new Long(77, 0));
    this.ia_1 = false;
    this.ja_1 = 2147483647;
    this.ka_1 = false;
    this.la_1 = 0.0;
    this.ma_1 = null;
    this.na_1 = null;
    this.oa_1 = false;
    this.pa_1 = 0.0;
    this.qa_1 = 0.0;
    this.ra_1 = false;
    this.sa_1 = false;
    this.ta_1 = 0;
    this.ua_1 = 0;
    this.va_1 = -1;
    this.wa_1 = 1;
    this.xa_1 = null;
  }
  protoOf(Game).zm = function () {
    this.h9_1.gc_1 = this.g9_1.an();
    this.h9_1.hc_1 = this.g9_1.bn();
    this.h9_1.dn(this.g9_1.cn());
    this.h9_1.ec_1 = this.g9_1.za('shapes', false);
  };
  protoOf(Game).en = function (x) {
    if (this.n9_1 && !x)
      this.o9_1 = 0.32;
    this.n9_1 = x;
  };
  protoOf(Game).ab = function (m) {
    return shelf(this, m).i();
  };
  protoOf(Game).hm = function (m, n) {
    return shelf(this, m).fn(index(this, m, n));
  };
  protoOf(Game).ye = function (m) {
    leave(this);
    this.da_1 = this.da_1 + 1 | 0;
    this.r9_1 = Phase_HOME_getInstance();
    this.s9_1 = m;
    this.g9_1.gn(m);
    clear(this);
    this.na_1 = null;
    this.fa_1 = 1.1;
    var e = this.da_1;
    var tmp0 = Companion_getInstance_10().rm_1[this.ha_1.em(Companion_getInstance_10().rm_1.length)];
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.ab(m);
    var i = Math.min(tmp0, b) - 1 | 0;
    if (m.equals(Mode_CARGO_getInstance())) {
      var g = shelf(this, m).ok(i);
      show(this, new CargoPlay(g), this.g9_1.hn(m));
      var tmp = Game$home$lambda(g);
      this.f9_1.bm(tmp, Game$home$lambda_0(e, this));
    } else {
      var k = shelf(this, m).kj(i);
      show(this, new KnotPlay(k), this.g9_1.hn(m));
      var tmp_0 = Game$home$lambda_1(this, k);
      this.f9_1.bm(tmp_0, Game$home$lambda_2(e, this));
    }
    this.al();
  };
  protoOf(Game).in = function (m, $super) {
    m = m === VOID ? this.g9_1.jn() : m;
    var tmp;
    if ($super === VOID) {
      this.ye(m);
      tmp = Unit_instance;
    } else {
      tmp = $super.ye.call(this, m);
    }
    return tmp;
  };
  protoOf(Game).kn = function () {
    var tmp0_safe_receiver = this.g9_1.ln();
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0 = get_entries();
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.q1_1 === tmp1_safe_receiver.p(0)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_safe_receiver_0 = tmp$ret$2;
      var tmp_0;
      if (tmp0_safe_receiver_0 == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_1 = getOrNull_0(tmp1_safe_receiver, 1);
        var tmp1_safe_receiver_0 = tmp0_safe_receiver_1 == null ? null : toIntOrNull(tmp0_safe_receiver_1);
        var tmp_1;
        if (tmp1_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_1 = this.g9_1.mn(tmp0_safe_receiver_0, tmp1_safe_receiver_0) == null ? null : to(tmp0_safe_receiver_0, tmp1_safe_receiver_0);
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Game).nn = function (m) {
    var tmp0_safe_receiver = this.kn();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver.t8_1.equals(m) ? tmp0_safe_receiver.u8_1 : null;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.g9_1.on(m) : tmp1_elvis_lhs;
  };
  protoOf(Game).pn = function (m, n) {
    leave(this);
    var s = this.g9_1.mn(m, n);
    this.g9_1.qn(m, n);
    this.g9_1.nm(m, n, s);
    if (s == null) {
      this.rn(m, n);
    } else {
      resume(this, m, n, s);
    }
  };
  protoOf(Game).xi = function (m, n, past, time, more) {
    this.da_1 = this.da_1 + 1 | 0;
    clear(this);
    this.s9_1 = m;
    this.t9_1 = n;
    this.g9_1.gn(m);
    this.r9_1 = Phase_PLAY_getInstance();
    this.u9_1.r3();
    var i = index(this, m, n);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = split(past, charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (element.length > 0) {
        destination.n(element);
      }
    }
    build(this, m, i, destination);
    this.fa_1 = 0.7;
    this.o9_1 = 0.32;
    show(this, ensureNotNull(this.ma_1), this.g9_1.ol(m, n));
    var tmp = this;
    var tmp_0 = this.ma_1;
    var tmp0_safe_receiver = tmp_0 instanceof KnotPlay ? tmp_0 : null;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bg_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.bk_1;
    tmp.i9_1 = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
    var tmp_1 = this;
    var tmp4_elvis_lhs = time == null ? null : coerceAtLeast_1(time, 0.0);
    tmp_1.j9_1 = tmp4_elvis_lhs == null ? this.i9_1 : tmp4_elvis_lhs;
    this.l9_1 = more;
    if (_get_clocked__i1dz7g(this) && this.j9_1 <= 0.0)
      this.r9_1 = Phase_LATE_getInstance();
    if (_get_clocked__i1dz7g(this) && !this.g9_1.za('seen_clock', false)) {
      this.g9_1.sn('seen_clock', false, true);
      say(this, Note_CLOCK_getInstance());
    } else {
      this.al();
    }
  };
  protoOf(Game).rn = function (m, n, past, time, more, $super) {
    past = past === VOID ? '' : past;
    time = time === VOID ? null : time;
    more = more === VOID ? 0 : more;
    var tmp;
    if ($super === VOID) {
      this.xi(m, n, past, time, more);
      tmp = Unit_instance;
    } else {
      tmp = $super.xi.call(this, m, n, past, time, more);
    }
    return tmp;
  };
  protoOf(Game).tn = function () {
    if (this.r9_1.equals(Phase_PLAY_getInstance())) {
      leave(this);
    }
    this.rn(this.s9_1, this.t9_1);
  };
  protoOf(Game).hj = function () {
    if (this.r9_1.equals(Phase_PLAY_getInstance()) || this.r9_1.equals(Phase_STUCK_getInstance()) || this.r9_1.equals(Phase_LATE_getInstance())) {
      this.g9_1.nm(this.s9_1, this.t9_1, this.u9_1.q() ? null : this.s9_1.q1_1 + ':' + this.t9_1 + ':' + joinToString_0(this.u9_1, ',') + ':3' + (this.i9_1 > 0 ? ':' + numberToInt(this.j9_1 * 10) / 10.0 + ':' + this.l9_1 : ''));
    }
  };
  protoOf(Game).un = function (x, y) {
    // Inline function 'kotlin.also' call
    var this_0 = grab(this, x, y);
    if (this_0)
      this.k9_1 = true;
    return this_0;
  };
  protoOf(Game).vn = function (x, y, slop) {
    if (!this.oa_1 || !this.r9_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    var tmp;
    if (!this.ra_1) {
      var tmp0 = x - this.pa_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - this.qa_1;
      tmp = hypot(tmp0, y_0) < slop;
    } else {
      tmp = false;
    }
    if (tmp)
      return Unit_instance;
    this.ra_1 = true;
    var tmp_0 = this.ma_1;
    var tmp0_elvis_lhs = tmp_0 instanceof KnotPlay ? tmp_0 : null;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var p = tmp_1;
    if (p.li_1 < 0)
      return Unit_instance;
    var g = this.h9_1.rk(x, y, 0.5 + 0.3);
    p.wn(g[0], g[1] - 0.55);
  };
  protoOf(Game).xn = function (x, y) {
    if (!this.oa_1)
      return Unit_instance;
    this.oa_1 = false;
    if (!this.r9_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    var p = this.ma_1;
    if (p instanceof KnotPlay) {
      if (this.h9_1.mc_1) {
        if (this.ra_1)
          return Unit_instance;
        var g = this.h9_1.rk(x, y, 0.5 + 0.3);
        var r = p.yn(g[0], g[1]);
        if (r >= 0 && p.zn(r)) {
          this.h9_1.mc_1 = false;
          this.g9_1.bl(Tool_CUT_getInstance(), -1);
          did(this, 'x' + r);
        }
        return Unit_instance;
      }
      if (p.li_1 < 0)
        return Unit_instance;
      if (!this.ra_1) {
        if (this.sa_1)
          p.fm();
        else {
          this.h9_1.kc_1 = -1;
          this.fa_1 = 1.5;
        }
        this.al();
        return Unit_instance;
      }
      var g_0 = this.h9_1.rk(x, y, 0.5 + 0.3);
      moved(this, p, p.ao(g_0[0], g_0[1] - 0.55));
    } else {
      if (p instanceof CargoPlay) {
        var tmp;
        if (this.ra_1) {
          var tmp0 = x - this.pa_1;
          // Inline function 'kotlin.math.hypot' call
          var y_0 = y - this.qa_1;
          tmp = hypot(tmp0, y_0) > 60.0;
        } else {
          tmp = false;
        }
        if (tmp)
          return Unit_instance;
        var g_1 = this.h9_1.rk(this.pa_1, this.qa_1, 0.5 + 0.25);
        var i = p.tk(g_1[0], g_1[1]);
        if (i >= 0) {
          load(this, p, i);
        }
      }
    }
  };
  protoOf(Game).bo = function () {
    this.oa_1 = false;
    var tmp = this.ma_1;
    var tmp0_safe_receiver = tmp instanceof KnotPlay ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (tmp0_safe_receiver.li_1 >= 0) {
        tmp0_safe_receiver.fm();
      }
    }
  };
  protoOf(Game).co = function (x, y) {
    if (!this.r9_1.equals(Phase_PLAY_getInstance()))
      return false;
    var g = this.h9_1.rk(x, y, 0.5 + 0.25);
    var p = this.ma_1;
    var tmp;
    if (p instanceof KnotPlay) {
      var tmp_0;
      if (this.h9_1.mc_1) {
        tmp_0 = p.yn(g[0], g[1]) >= 0;
      } else {
        var tmp_1;
        if (p.li_1 >= 0) {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.let' call
          var it = p.tk(g[0], g[1]);
          tmp_1 = (it >= 0 && p.do(it));
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else {
      if (p instanceof CargoPlay) {
        tmp = p.tk(g[0], g[1]) >= 0;
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(Game).eo = function () {
    this.v9_1 = null;
    this.al();
  };
  protoOf(Game).vk = function (t) {
    if (!this.r9_1.equals(Phase_PLAY_getInstance()) && !this.r9_1.equals(Phase_STUCK_getInstance()))
      return Unit_instance;
    if (this.h9_1.mc_1) {
      this.h9_1.mc_1 = false;
      this.al();
      if (t.equals(Tool_CUT_getInstance()) || t.equals(Tool_LIFT_getInstance()))
        return Unit_instance;
    }
    var p = this.ma_1;
    var tmp;
    if (p instanceof KnotPlay) {
      tmp = p.li_1 >= 0;
    } else {
      tmp = false;
    }
    if (tmp) {
      p.fm();
    }
    var tmp_0;
    var tmp_1;
    if (t.equals(Tool_PEG_getInstance()) && !canPeg(this)) {
      tmp_1 = true;
    } else {
      var tmp_2;
      if (t.equals(Tool_BACK_getInstance())) {
        var tmp0 = this.u9_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_3;
          if (isInterface(tmp0, Collection)) {
            tmp_3 = tmp0.q();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.f();
          while (_iterator__ex2g4s.g()) {
            var element = _iterator__ex2g4s.h();
            if (charCodeAt(element, 0) === _Char___init__impl__6a9atx(97) || charCodeAt(element, 0) === _Char___init__impl__6a9atx(102)) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }
        tmp_2 = tmp$ret$0;
      } else {
        tmp_2 = false;
      }
      tmp_1 = tmp_2;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = (t.equals(Tool_HOOK_getInstance()) && !canHook(this));
    }
    if (tmp_0)
      return Unit_instance;
    if (this.g9_1.fo(t) <= 0) {
      offer(this, t);
      return Unit_instance;
    }
    if (this.r9_1.equals(Phase_STUCK_getInstance())) {
      this.r9_1 = Phase_PLAY_getInstance();
      this.ga_1 = 0.0;
    }
    switch (t.r1_1) {
      case 0:
        if ((p instanceof KnotPlay ? p : null) == null)
          return Unit_instance;
        if (p.go()) {
          undone(this);
        } else {
          var tmp0_0 = this.u9_1;
          var tmp$ret$2;
          $l$block_2: {
            // Inline function 'kotlin.collections.any' call
            var tmp_4;
            if (isInterface(tmp0_0, Collection)) {
              tmp_4 = tmp0_0.q();
            } else {
              tmp_4 = false;
            }
            if (tmp_4) {
              tmp$ret$2 = false;
              break $l$block_2;
            }
            var _iterator__ex2g4s_0 = tmp0_0.f();
            while (_iterator__ex2g4s_0.g()) {
              var element_0 = _iterator__ex2g4s_0.h();
              if (charCodeAt(element_0, 0) === _Char___init__impl__6a9atx(97) || charCodeAt(element_0, 0) === _Char___init__impl__6a9atx(120)) {
                tmp$ret$2 = true;
                break $l$block_2;
              }
            }
            tmp$ret$2 = false;
          }
          if (tmp$ret$2) {
            rebuilt(this);
          }
        }

        break;
      case 1:
        if (!this.ca_1 && this.h9_1.kc_1 < 0) {
          think(this, Game$tool$lambda(this));
        }

        break;
      case 2:
      case 6:
        this.h9_1.mc_1 = true;
        say(this, Note_PICK_getInstance());
        break;
      case 3:
        if ((p instanceof KnotPlay ? p : null) == null)
          return Unit_instance;
        if (p.lj()) {
          this.g9_1.bl(t, -1);
          did(this, 'p');
          this.h9_1.ho();
        }

        break;
      case 5:
        if ((p instanceof CargoPlay ? p : null) == null)
          return Unit_instance;
        if (!p.bf()) {
          say(this, Note_WAIT_getInstance());
          return Unit_instance;
        }

        p.pk();
        this.g9_1.bl(t, -1);
        did(this, 'h');
        break;
      case 4:
        if (!(p instanceof CargoPlay))
          return Unit_instance;
        if (!p.bf()) {
          say(this, Note_WAIT_getInstance());
          return Unit_instance;
        }

        this.g9_1.bl(t, -1);
        rebuilt(this);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  };
  protoOf(Game).io = function (t) {
    if (this.g9_1.km() < t.lo_1)
      return false;
    var _receiver__tnumb7 = this.g9_1;
    _receiver__tnumb7.lm(_receiver__tnumb7.km() - t.lo_1 | 0);
    this.no(t);
    return true;
  };
  protoOf(Game).no = function (t) {
    this.g9_1.bl(t, 1);
    this.v9_1 = null;
    this.al();
    this.vk(t);
  };
  protoOf(Game).oo = function () {
    if (!this.r9_1.equals(Phase_LATE_getInstance()))
      return Unit_instance;
    this.j9_1 = Clock_instance.po(this.i9_1);
    this.l9_1 = this.l9_1 + 1 | 0;
    this.r9_1 = Phase_PLAY_getInstance();
    this.k9_1 = false;
    this.fa_1 = 0.7;
    this.hj();
    this.al();
  };
  protoOf(Game).qo = function () {
    if (!this.r9_1.equals(Phase_LATE_getInstance()) || this.g9_1.km() < 80)
      return false;
    var _receiver__tnumb7 = this.g9_1;
    _receiver__tnumb7.lm(_receiver__tnumb7.km() - 80 | 0);
    this.oo();
    return true;
  };
  protoOf(Game).ro = function () {
    if (!this.y9_1 && this.r9_1.equals(Phase_WON_getInstance())) {
      this.y9_1 = true;
      var _receiver__tnumb7 = this.g9_1;
      _receiver__tnumb7.lm(_receiver__tnumb7.km() + this.x9_1 | 0);
      this.al();
    }
  };
  protoOf(Game).so = function (n) {
    var _receiver__tnumb7 = this.g9_1;
    _receiver__tnumb7.lm(_receiver__tnumb7.km() + n | 0);
    this.al();
  };
  protoOf(Game).to = function (m, n) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = until(n, n + 10 | 0);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.t_1;
    var last = tmp0.u_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (it <= this.ab(m) && !this.g9_1.uo(m, it)) {
          destination.n(element);
        }
      }
       while (!(element === last));
    return destination;
  };
  protoOf(Game).vo = function (m, n) {
    // Inline function 'kotlin.let' call
    var it = this.to(m, n).i();
    return it < 3 ? 0 : imul(it, 50);
  };
  protoOf(Game).wo = function (m, n, many, film) {
    var tmp;
    if (many) {
      tmp = this.to(m, n);
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = listOf(n);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.g9_1.uo(m, element)) {
          destination.n(element);
        }
      }
      tmp = destination;
    }
    var all = tmp;
    var price = film ? 0 : many ? this.vo(m, n) : 100;
    if (all.q() || (!film && (price === 0 || this.g9_1.km() < price)))
      return false;
    var _receiver__tnumb7 = this.g9_1;
    _receiver__tnumb7.lm(_receiver__tnumb7.km() - price | 0);
    this.g9_1.xo(m, all);
    this.al();
    return true;
  };
  protoOf(Game).al = function () {
    var tmp = this.ma_1;
    var k = tmp instanceof KnotPlay ? tmp : null;
    var on = !this.r9_1.equals(Phase_HOME_getInstance()) && !(k == null);
    var tmp_0 = this.r9_1;
    var tmp_1 = this.s9_1;
    var tmp_2 = this.t9_1;
    var tmp_3 = this.r9_1.equals(Phase_HOME_getInstance()) ? 0 : this.hm(this.s9_1, this.t9_1);
    var tmp_4 = this.g9_1.km();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_tools(this.s9_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = to(item, this.g9_1.fo(item));
      destination.n(tmp$ret$2);
    }
    var tmp_5 = destination;
    var tmp_6 = progress(this);
    var tmp_7 = whole(this);
    var tmp_8 = this.h9_1.mc_1;
    var tmp_9 = this.ca_1;
    var tmp_10 = moves(this);
    var tmp_11 = on ? Stars_instance.yo(ensureNotNull(k).bg_1.vj_1) : 0;
    var tmp_12 = on ? Stars_instance.zo(ensureNotNull(k).bg_1.vj_1) : 0;
    var tmp0 = this.u9_1;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_13;
      if (isInterface(tmp0, Collection)) {
        tmp_13 = tmp0.q();
      } else {
        tmp_13 = false;
      }
      if (tmp_13) {
        tmp$ret$3 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0.f();
      while (_iterator__ex2g4s_0.g()) {
        var element = _iterator__ex2g4s_0.h();
        if (charCodeAt(element, 0) === _Char___init__impl__6a9atx(97) || charCodeAt(element, 0) === _Char___init__impl__6a9atx(120) || charCodeAt(element, 0) === _Char___init__impl__6a9atx(102)) {
          tmp$ret$3 = true;
          break $l$block_0;
        }
      }
      tmp$ret$3 = false;
    }
    this.f9_1.ap(new Hud(tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp$ret$3, this.v9_1, canPeg(this), canHook(this), this.w9_1, this.x9_1, this.y9_1, this.z9_1, this.aa_1, this.ba_1, this.t9_1 === 1 && this.r9_1.equals(Phase_PLAY_getInstance()) ? 1 : 0, _get_clocked__i1dz7g(this) ? seconds(this) : -1, Clock_instance.po(this.i9_1), this.l9_1, this.m9_1));
  };
  function Hud(phase, mode, number, hard, coins, tools, done, total, choosing, thinking, moves, three, two, canUndo, offer, canPeg, canHook, stars, reward, doubled, note, noteValue, noteId, coach, time, more, extended, bonus) {
    phase = phase === VOID ? Phase_HOME_getInstance() : phase;
    mode = mode === VOID ? Mode_UNTIE_getInstance() : mode;
    number = number === VOID ? 1 : number;
    hard = hard === VOID ? 0 : hard;
    coins = coins === VOID ? 0 : coins;
    tools = tools === VOID ? emptyList() : tools;
    done = done === VOID ? 0 : done;
    total = total === VOID ? 1 : total;
    choosing = choosing === VOID ? false : choosing;
    thinking = thinking === VOID ? false : thinking;
    moves = moves === VOID ? 0 : moves;
    three = three === VOID ? 0 : three;
    two = two === VOID ? 0 : two;
    canUndo = canUndo === VOID ? false : canUndo;
    offer = offer === VOID ? null : offer;
    canPeg = canPeg === VOID ? false : canPeg;
    canHook = canHook === VOID ? false : canHook;
    stars = stars === VOID ? 0 : stars;
    reward = reward === VOID ? 0 : reward;
    doubled = doubled === VOID ? false : doubled;
    note = note === VOID ? Note_NONE_getInstance() : note;
    noteValue = noteValue === VOID ? 0 : noteValue;
    noteId = noteId === VOID ? 0 : noteId;
    coach = coach === VOID ? 0 : coach;
    time = time === VOID ? -1 : time;
    more = more === VOID ? 0 : more;
    extended = extended === VOID ? 0 : extended;
    bonus = bonus === VOID ? 0 : bonus;
    this.bp_1 = phase;
    this.cp_1 = mode;
    this.dp_1 = number;
    this.ep_1 = hard;
    this.fp_1 = coins;
    this.gp_1 = tools;
    this.hp_1 = done;
    this.ip_1 = total;
    this.jp_1 = choosing;
    this.kp_1 = thinking;
    this.lp_1 = moves;
    this.mp_1 = three;
    this.np_1 = two;
    this.op_1 = canUndo;
    this.pp_1 = offer;
    this.qp_1 = canPeg;
    this.rp_1 = canHook;
    this.sp_1 = stars;
    this.tp_1 = reward;
    this.up_1 = doubled;
    this.vp_1 = note;
    this.wp_1 = noteValue;
    this.xp_1 = noteId;
    this.yp_1 = coach;
    this.zp_1 = time;
    this.aq_1 = more;
    this.bq_1 = extended;
    this.cq_1 = bonus;
  }
  protoOf(Hud).toString = function () {
    return 'Hud(phase=' + this.bp_1.toString() + ', mode=' + this.cp_1.toString() + ', number=' + this.dp_1 + ', hard=' + this.ep_1 + ', coins=' + this.fp_1 + ', tools=' + toString_1(this.gp_1) + ', done=' + this.hp_1 + ', total=' + this.ip_1 + ', choosing=' + this.jp_1 + ', thinking=' + this.kp_1 + ', moves=' + this.lp_1 + ', three=' + this.mp_1 + ', two=' + this.np_1 + ', canUndo=' + this.op_1 + ', offer=' + toString_0(this.pp_1) + ', canPeg=' + this.qp_1 + ', canHook=' + this.rp_1 + ', stars=' + this.sp_1 + ', reward=' + this.tp_1 + ', doubled=' + this.up_1 + ', note=' + this.vp_1.toString() + ', noteValue=' + this.wp_1 + ', noteId=' + this.xp_1 + ', coach=' + this.yp_1 + ', time=' + this.zp_1 + ', more=' + this.aq_1 + ', extended=' + this.bq_1 + ', bonus=' + this.cq_1 + ')';
  };
  protoOf(Hud).hashCode = function () {
    var result = this.bp_1.hashCode();
    result = imul(result, 31) + this.cp_1.hashCode() | 0;
    result = imul(result, 31) + this.dp_1 | 0;
    result = imul(result, 31) + this.ep_1 | 0;
    result = imul(result, 31) + this.fp_1 | 0;
    result = imul(result, 31) + hashCode_0(this.gp_1) | 0;
    result = imul(result, 31) + this.hp_1 | 0;
    result = imul(result, 31) + this.ip_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.jp_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.kp_1) | 0;
    result = imul(result, 31) + this.lp_1 | 0;
    result = imul(result, 31) + this.mp_1 | 0;
    result = imul(result, 31) + this.np_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.op_1) | 0;
    result = imul(result, 31) + (this.pp_1 == null ? 0 : this.pp_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.qp_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.rp_1) | 0;
    result = imul(result, 31) + this.sp_1 | 0;
    result = imul(result, 31) + this.tp_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.up_1) | 0;
    result = imul(result, 31) + this.vp_1.hashCode() | 0;
    result = imul(result, 31) + this.wp_1 | 0;
    result = imul(result, 31) + this.xp_1 | 0;
    result = imul(result, 31) + this.yp_1 | 0;
    result = imul(result, 31) + this.zp_1 | 0;
    result = imul(result, 31) + this.aq_1 | 0;
    result = imul(result, 31) + this.bq_1 | 0;
    result = imul(result, 31) + this.cq_1 | 0;
    return result;
  };
  protoOf(Hud).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Hud))
      return false;
    if (!this.bp_1.equals(other.bp_1))
      return false;
    if (!this.cp_1.equals(other.cp_1))
      return false;
    if (!(this.dp_1 === other.dp_1))
      return false;
    if (!(this.ep_1 === other.ep_1))
      return false;
    if (!(this.fp_1 === other.fp_1))
      return false;
    if (!equals(this.gp_1, other.gp_1))
      return false;
    if (!(this.hp_1 === other.hp_1))
      return false;
    if (!(this.ip_1 === other.ip_1))
      return false;
    if (!(this.jp_1 === other.jp_1))
      return false;
    if (!(this.kp_1 === other.kp_1))
      return false;
    if (!(this.lp_1 === other.lp_1))
      return false;
    if (!(this.mp_1 === other.mp_1))
      return false;
    if (!(this.np_1 === other.np_1))
      return false;
    if (!(this.op_1 === other.op_1))
      return false;
    if (!equals(this.pp_1, other.pp_1))
      return false;
    if (!(this.qp_1 === other.qp_1))
      return false;
    if (!(this.rp_1 === other.rp_1))
      return false;
    if (!(this.sp_1 === other.sp_1))
      return false;
    if (!(this.tp_1 === other.tp_1))
      return false;
    if (!(this.up_1 === other.up_1))
      return false;
    if (!this.vp_1.equals(other.vp_1))
      return false;
    if (!(this.wp_1 === other.wp_1))
      return false;
    if (!(this.xp_1 === other.xp_1))
      return false;
    if (!(this.yp_1 === other.yp_1))
      return false;
    if (!(this.zp_1 === other.zp_1))
      return false;
    if (!(this.aq_1 === other.aq_1))
      return false;
    if (!(this.bq_1 === other.bq_1))
      return false;
    if (!(this.cq_1 === other.cq_1))
      return false;
    return true;
  };
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    Phase_HOME_instance = new Phase('HOME', 0);
    Phase_PLAY_instance = new Phase('PLAY', 1);
    Phase_WON_instance = new Phase('WON', 2);
    Phase_STUCK_instance = new Phase('STUCK', 3);
    Phase_LATE_instance = new Phase('LATE', 4);
  }
  var Phase_HOME_instance;
  var Phase_PLAY_instance;
  var Phase_WON_instance;
  var Phase_STUCK_instance;
  var Phase_LATE_instance;
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    Note_NONE_instance = new Note('NONE', 0);
    Note_FULL_instance = new Note('FULL', 1);
    Note_FROZEN_instance = new Note('FROZEN', 2);
    Note_PICK_instance = new Note('PICK', 3);
    Note_WAIT_instance = new Note('WAIT', 4);
    Note_FIXED_instance = new Note('FIXED', 5);
    Note_SHORT_instance = new Note('SHORT', 6);
    Note_COVERED_instance = new Note('COVERED', 7);
    Note_HOOKED_instance = new Note('HOOKED', 8);
    Note_CLOCK_instance = new Note('CLOCK', 9);
  }
  var Note_NONE_instance;
  var Note_FULL_instance;
  var Note_FROZEN_instance;
  var Note_PICK_instance;
  var Note_WAIT_instance;
  var Note_FIXED_instance;
  var Note_SHORT_instance;
  var Note_COVERED_instance;
  var Note_HOOKED_instance;
  var Note_CLOCK_instance;
  function Note(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Clock() {
    this.im_1 = 80;
  }
  protoOf(Clock).po = function (whole) {
    // Inline function 'kotlin.comparisons.maxOf' call
    return Math.max(60, whole);
  };
  protoOf(Clock).jm = function (left, whole, hard) {
    var tmp;
    if (whole <= 0 || left <= 0.0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.intArrayOf' call
      // Inline function 'kotlin.math.ceil' call
      var x = (new Int32Array([10, 20, 30]))[hard] * coerceAtMost_0(left / whole, 1.0);
      var tmp$ret$1 = Math.ceil(x);
      tmp = numberToInt(tmp$ret$1);
    }
    return tmp;
  };
  var Clock_instance;
  function Clock_getInstance() {
    return Clock_instance;
  }
  function Stars() {
  }
  protoOf(Stars).yo = function (par) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = (par + 3 | 0) / 4 | 0;
    return par + Math.max(1, b) | 0;
  };
  protoOf(Stars).zo = function (par) {
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = (imul(par, 3) + 4 | 0) / 5 | 0;
    return par + Math.max(3, b) | 0;
  };
  protoOf(Stars).gm = function (moves, par, helped) {
    return moves <= this.yo(par) && !helped ? 3 : moves <= this.zo(par) ? 2 : 1;
  };
  var Stars_instance;
  function Stars_getInstance() {
    return Stars_instance;
  }
  function Phase_HOME_getInstance() {
    static_init_0();
    return Phase_HOME_instance;
  }
  function Phase_PLAY_getInstance() {
    static_init_0();
    return Phase_PLAY_instance;
  }
  function Phase_WON_getInstance() {
    static_init_0();
    return Phase_WON_instance;
  }
  function Phase_STUCK_getInstance() {
    static_init_0();
    return Phase_STUCK_instance;
  }
  function Phase_LATE_getInstance() {
    static_init_0();
    return Phase_LATE_instance;
  }
  function Note_NONE_getInstance() {
    static_init_1();
    return Note_NONE_instance;
  }
  function Note_FULL_getInstance() {
    static_init_1();
    return Note_FULL_instance;
  }
  function Note_FROZEN_getInstance() {
    static_init_1();
    return Note_FROZEN_instance;
  }
  function Note_PICK_getInstance() {
    static_init_1();
    return Note_PICK_instance;
  }
  function Note_WAIT_getInstance() {
    static_init_1();
    return Note_WAIT_instance;
  }
  function Note_FIXED_getInstance() {
    static_init_1();
    return Note_FIXED_instance;
  }
  function Note_SHORT_getInstance() {
    static_init_1();
    return Note_SHORT_instance;
  }
  function Note_COVERED_getInstance() {
    static_init_1();
    return Note_COVERED_instance;
  }
  function Note_HOOKED_getInstance() {
    static_init_1();
    return Note_HOOKED_instance;
  }
  function Note_CLOCK_getInstance() {
    static_init_1();
    return Note_CLOCK_instance;
  }
  function Companion_11() {
    Companion_instance_11 = this;
    this.dq_1 = new Long(705032704, 1);
    this.eq_1 = new Long(-259084288, 27);
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    if (Companion_instance_11 == null)
      new Companion_11();
    return Companion_instance_11;
  }
  function Beat() {
    Companion_getInstance_11();
    this.fq_1 = 0;
    this.gq_1 = 0;
    this.hq_1 = null;
    this.iq_1 = new Steady();
    this.jq_1 = new Long(0, 0);
    this.kq_1 = new Long(0, 0);
    this.lq_1 = new Long(0, 0);
    this.mq_1 = longArray(4);
    this.nq_1 = 0;
    this.oq_1 = 1 / 60.0;
  }
  protoOf(Beat).pq = function () {
    return Pace_instance.dr(this.fq_1, this.iq_1.sq_1);
  };
  protoOf(Beat).er = function (t) {
    if (compare(t, this.jq_1) <= 0)
      return false;
    if (equalsLong(this.jq_1, new Long(0, 0)) || compare(subtract(t, this.jq_1), new Long(1000000000, 0)) > 0) {
      if (!equalsLong(this.jq_1, new Long(0, 0)) && compare(subtract(t, this.jq_1), new Long(-259084288, 27)) > 0) {
        this.iq_1.fr();
      }
      this.lq_1 = add(t, new Long(705032704, 1));
      this.jq_1 = t;
      this.kq_1 = t;
      this.nq_1 = 0;
      fill_1(this.mq_1, new Long(0, 0));
      return true;
    }
    var _unary__edvuaz = this.nq_1;
    this.nq_1 = _unary__edvuaz + 1 | 0;
    this.mq_1[_unary__edvuaz & 3] = subtract(t, this.jq_1);
    this.jq_1 = t;
    var g = new Long(-1, 2147483647);
    var indexedObject = this.mq_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var x = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (compare(new Long(1, 0), x) <= 0 ? compare(x, g) < 0 : false)
        g = x;
    }
    var tmp = this;
    // Inline function 'kotlin.Long.div' call
    var this_0 = g;
    tmp.oq_1 = toNumber(this_0) / 1.0E9;
    var p = this.pq();
    if (!Pace_instance.gr(subtract(t, this.kq_1), p))
      return false;
    // Inline function 'kotlin.Long.div' call
    var this_1 = subtract(t, this.kq_1);
    var dt = toNumber(this_1) / 1.0E9;
    this.kq_1 = t;
    if (compare(t, this.lq_1) > 0 && this.iq_1.ir(dt, this.oq_1 * Pace_instance.hr(1 / this.oq_1, p), p, this.gq_1)) {
      var tmp0_safe_receiver = this.hq_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.iq_1.sq_1);
    }
    return true;
  };
  protoOf(Beat).jr = function () {
    this.iq_1.fr();
  };
  function Pace() {
    this.cr_1 = 0.82;
  }
  protoOf(Pace).gr = function (since, wanted) {
    return wanted <= 0 || compare(since, numberToLong(0.82 * 1.0E9 / wanted)) >= 0;
  };
  protoOf(Pace).hr = function (hz, wanted) {
    if (wanted <= 0 || hz <= 0.0)
      return 1;
    var x = 0.82 * hz / wanted;
    var n = numberToInt(x);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = x - n > 1.0E-4 ? n + 1 | 0 : n;
    return Math.max(1, b);
  };
  protoOf(Pace).dr = function (a, b) {
    var tmp;
    if (a === 0) {
      tmp = b;
    } else if (b === 0) {
      tmp = a;
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      tmp = Math.min(a, b);
    }
    return tmp;
  };
  var Pace_instance;
  function Pace_getInstance() {
    return Pace_instance;
  }
  function Companion_12() {
    this.kr_1 = 0.5;
  }
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function Steady(span, wait) {
    span = span === VOID ? 2.0 : span;
    wait = wait === VOID ? 60.0 : wait;
    this.qq_1 = span;
    this.rq_1 = wait;
    this.sq_1 = 0;
    this.tq_1 = 0.0;
    this.uq_1 = 0;
    this.vq_1 = 0;
    this.wq_1 = 0;
    this.xq_1 = 0.0;
    this.yq_1 = 0;
    this.zq_1 = 0;
    this.ar_1 = false;
    this.br_1 = 0.0;
  }
  protoOf(Steady).ir = function (dt, expected, pace, heat) {
    if (dt <= 0.0 || dt > 0.5 || expected <= 0.0)
      return false;
    if (this.br_1 > 0.0) {
      this.br_1 = this.br_1 - dt;
      return false;
    }
    this.tq_1 = this.tq_1 + dt;
    this.uq_1 = this.uq_1 + 1 | 0;
    if (dt > 1.4 * expected) {
      this.vq_1 = this.vq_1 + 1 | 0;
    }
    if (this.tq_1 < this.qq_1)
      return false;
    var share = this.vq_1 / this.uq_1;
    var t = this.tq_1;
    this.tq_1 = 0.0;
    this.uq_1 = 0;
    this.vq_1 = 0;
    if (share > (pace === 0 ? 0.1 : 0.3)) {
      this.xq_1 = 0.0;
      this.wq_1 = this.wq_1 + 1 | 0;
      var enough = this.ar_1 ? 1 : 2;
      if (this.wq_1 < enough)
        return false;
      this.wq_1 = 0;
      var next = pace === 0 ? 60 : 30;
      if (pace === 30 || next === this.sq_1)
        return false;
      this.sq_1 = next;
      this.yq_1 = this.yq_1 + 1 | 0;
      this.zq_1 = heat;
      this.ar_1 = false;
      this.br_1 = 0.5;
      return true;
    }
    this.wq_1 = 0;
    if (share > 0.02) {
      this.xq_1 = 0.0;
      return false;
    }
    this.xq_1 = this.xq_1 + t;
    if (this.ar_1 && this.xq_1 >= 30.0)
      this.ar_1 = false;
    if (this.sq_1 === 0 || this.yq_1 >= 3 || this.xq_1 < this.rq_1 * this.yq_1 || (this.zq_1 > 0 && heat >= this.zq_1))
      return false;
    this.sq_1 = this.sq_1 === 30 ? 60 : 0;
    this.xq_1 = 0.0;
    this.ar_1 = true;
    this.br_1 = 0.5;
    return true;
  };
  protoOf(Steady).fr = function () {
    var was = this.sq_1;
    this.sq_1 = 0;
    this.tq_1 = 0.0;
    this.uq_1 = 0;
    this.vq_1 = 0;
    this.wq_1 = 0;
    this.xq_1 = 0.0;
    this.yq_1 = 0;
    this.zq_1 = 0;
    this.ar_1 = false;
    this.br_1 = 0.0;
    return !(was === 0);
  };
  function get_GIFTS() {
    _init_properties_Save_kt__3e3icd();
    return GIFTS;
  }
  var GIFTS;
  function Gift(coins, tool, count) {
    tool = tool === VOID ? null : tool;
    count = count === VOID ? 0 : count;
    this.lr_1 = coins;
    this.mr_1 = tool;
    this.nr_1 = count;
  }
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    Tool_UNDO_instance = new Tool('UNDO', 0, 0, 0);
    Tool_HINT_instance = new Tool('HINT', 1, 30, 3);
    Tool_CUT_instance = new Tool('CUT', 2, 100, 1);
    Tool_PEG_instance = new Tool('PEG', 3, 80, 1);
    Tool_BACK_instance = new Tool('BACK', 4, 20, 5);
    Tool_HOOK_instance = new Tool('HOOK', 5, 80, 1);
    Tool_LIFT_instance = new Tool('LIFT', 6, 100, 1);
  }
  var Tool_UNDO_instance;
  var Tool_HINT_instance;
  var Tool_CUT_instance;
  var Tool_PEG_instance;
  var Tool_BACK_instance;
  var Tool_HOOK_instance;
  var Tool_LIFT_instance;
  function valueOf(value) {
    static_init_2();
    switch (value) {
      case 'UNDO':
        return Tool_UNDO_getInstance();
      case 'HINT':
        return Tool_HINT_getInstance();
      case 'CUT':
        return Tool_CUT_getInstance();
      case 'PEG':
        return Tool_PEG_getInstance();
      case 'BACK':
        return Tool_BACK_getInstance();
      case 'HOOK':
        return Tool_HOOK_getInstance();
      case 'LIFT':
        return Tool_LIFT_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.untieropedock.core.Tool.' + value);
        break;
    }
  }
  function Tool(name, ordinal, price, gift) {
    Enum.call(this, name, ordinal);
    this.lo_1 = price;
    this.mo_1 = gift;
  }
  function int($this, k, d) {
    var tmp0_safe_receiver = $this.ya_1.or(k);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  }
  function put($this, k, x) {
    return $this.ya_1.pr(k, x.toString());
  }
  function front($this, m, n) {
    return $this.ya_1.pr('front_' + m.q1_1, n === $this.qr(m) ? null : n.toString());
  }
  function _set_runs__9tk4cv($this, x) {
    if (!equals(x, _get_runs__ddc3yb($this))) {
      // Inline function 'kotlin.text.ifEmpty' call
      var this_0 = joinToString_0(x, ';');
      var tmp;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(this_0) === 0) {
        tmp = null;
      } else {
        tmp = this_0;
      }
      var tmp$ret$0 = tmp;
      $this.ya_1.pr('runs', tmp$ret$0);
    }
  }
  function _get_runs__ddc3yb($this) {
    var tmp0_safe_receiver = $this.ya_1.or('runs');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(59)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp1_safe_receiver.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(element) > 0) {
          destination.n(element);
        }
      }
      tmp = destination;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
  }
  function of($this, s, m, n) {
    return startsWith(s, m.q1_1 + ':' + n + ':');
  }
  function hand($this, g, times) {
    times = times === VOID ? 1 : times;
    $this.lm($this.km() + imul(g.lr_1, times) | 0);
    var tmp0_safe_receiver = g.mr_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.bl(tmp0_safe_receiver, imul(g.nr_1, times));
    }
  }
  function missed($this, today) {
    // Inline function 'kotlin.let' call
    var it = int($this, 'str_day', -99);
    return it > (today + 1 | 0) ? 0 : coerceAtLeast((today - it | 0) - 1 | 0, 0);
  }
  function Companion_13() {
    this.rr_1 = '3';
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function win$free(this$0, $m, from) {
    var k = from;
    while (this$0.sr($m, k) > 0) {
      k = k + 1 | 0;
    }
    return k;
  }
  function Save(v) {
    this.ya_1 = v;
  }
  protoOf(Save).lm = function (x) {
    return put(this, 'coins', coerceIn(x, 0, 9999999));
  };
  protoOf(Save).km = function () {
    return int(this, 'coins', 100);
  };
  protoOf(Save).fo = function (t) {
    return get_free(t) ? 1 : int(this, 'tool_' + t.q1_1, t.mo_1);
  };
  protoOf(Save).bl = function (t, n) {
    if (!get_free(t)) {
      put(this, 'tool_' + t.q1_1, coerceIn(this.fo(t) + n | 0, 0, 999));
    }
  };
  protoOf(Save).qr = function (m) {
    return int(this, 'open_' + m.q1_1, 1);
  };
  protoOf(Save).uo = function (m, n) {
    var tmp;
    if (1 <= n ? n <= this.qr(m) : false) {
      tmp = true;
    } else {
      var tmp_0;
      if (n > 0) {
        var tmp0_safe_receiver = this.ya_1.or('more_' + m.q1_1);
        var tmp_1 = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, n - 1 | 0);
        tmp_0 = equals(tmp_1 == null ? null : new Char(tmp_1), new Char(_Char___init__impl__6a9atx(49)));
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Save).xo = function (m, levels) {
    var tmp0_elvis_lhs = this.ya_1.or('more_' + m.q1_1);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    var _iterator__ex2g4s = levels.f();
    while (_iterator__ex2g4s.g()) {
      var n = _iterator__ex2g4s.h();
      if (n > this.qr(m)) {
        while (s.a() < n) {
          s.v5(_Char___init__impl__6a9atx(48));
        }
        s.h6(n - 1 | 0, _Char___init__impl__6a9atx(49));
      }
    }
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(s) > 0) {
      this.ya_1.pr('more_' + m.q1_1, s.toString());
    }
  };
  protoOf(Save).on = function (m) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'front_' + m.q1_1, 0);
    return this.uo(m, it) ? it : this.qr(m);
  };
  protoOf(Save).qn = function (m, n) {
    if (this.uo(m, n) && this.sr(m, n) === 0 && !(this.on(m) === n)) {
      front(this, m, n);
    }
  };
  protoOf(Save).tr = function (m, n) {
    return this.uo(m, n + 1 | 0) ? n + 1 | 0 : this.on(m);
  };
  protoOf(Save).sr = function (m, n) {
    var tmp0_safe_receiver = this.ya_1.or('stars_' + m.q1_1);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, n - 1 | 0);
    var tmp;
    var tmp_0 = tmp1_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      tmp = digitToIntOrNull(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  };
  protoOf(Save).ur = function (m) {
    var tmp0_safe_receiver = this.ya_1.or('stars_' + m.q1_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.sumOf' call
      var sum = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var tmp0_elvis_lhs = digitToIntOrNull(element);
        sum = tmp_0 + (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) | 0;
      }
      tmp = sum;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).mm = function (m, n, stars) {
    var _unary__edvuaz = this.vr();
    this.wr(_unary__edvuaz + 1 | 0);
    if (!this.uo(m, n))
      return Unit_instance;
    var here = this.on(m) === n;
    var tmp0_elvis_lhs = this.ya_1.or('stars_' + m.q1_1);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    while (s.a() < n) {
      s.v5(_Char___init__impl__6a9atx(48));
    }
    var tmp1_elvis_lhs = digitToIntOrNull(s.b(n - 1 | 0));
    if (stars > (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) {
      s.h6(n - 1 | 0, Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(48), stars));
    }
    this.ya_1.pr('stars_' + m.q1_1, s.toString());
    if (n === this.qr(m)) {
      put(this, 'open_' + m.q1_1, win$free(this, m, n + 1 | 0));
    } else if (n > this.qr(m)) {
      this.xo(m, listOf(n + 1 | 0));
    }
    if (here) {
      // Inline function 'kotlin.let' call
      var it = win$free(this, m, n + 1 | 0);
      var tmp$ret$0 = this.uo(m, it) ? it : this.qr(m);
      front(this, m, tmp$ret$0);
    }
  };
  protoOf(Save).wr = function (x) {
    return put(this, 'wins', x);
  };
  protoOf(Save).vr = function () {
    return int(this, 'wins', 0);
  };
  protoOf(Save).ol = function (m, n) {
    return (((n - 1 | 0) / 15 | 0) + m.r1_1 | 0) % 5 | 0;
  };
  protoOf(Save).hn = function (m, n, $super) {
    n = n === VOID ? this.qr(m) : n;
    return $super === VOID ? this.ol(m, n) : $super.ol.call(this, m, n);
  };
  protoOf(Save).gn = function (m) {
    return this.ya_1.pr('last', m.q1_1);
  };
  protoOf(Save).jn = function () {
    var tmp0 = get_entries();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.q1_1 === this.ya_1.or('last')) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    return tmp0_elvis_lhs == null ? Mode_UNTIE_getInstance() : tmp0_elvis_lhs;
  };
  protoOf(Save).xr = function (s) {
    return this.ya_1.pr('run', s);
  };
  protoOf(Save).ln = function () {
    return this.ya_1.or('run');
  };
  protoOf(Save).mn = function (m, n) {
    var tmp0 = plus(listOfNotNull(this.ln()), _get_runs__ddc3yb(this));
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (of(this, element, m, n)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_safe_receiver = tmp$ret$0;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (getOrNull_0(split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)])), 3) === '3') {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Save).nm = function (m, n, s) {
    var was = this.ln();
    // Inline function 'kotlin.collections.filterNot' call
    var tmp0 = _get_runs__ddc3yb(this);
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (!of(this, element, m, n)) {
        destination.n(element);
      }
    }
    var rest = destination;
    var tmp;
    if (was == null || of(this, was, m, n)) {
      tmp = rest;
    } else {
      var tmp_0 = listOf(was);
      // Inline function 'kotlin.collections.filterNot' call
      // Inline function 'kotlin.collections.filterNotTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = rest.f();
      while (_iterator__ex2g4s_0.g()) {
        var element_0 = _iterator__ex2g4s_0.h();
        if (!equals(take(split(element_0, charArrayOf([_Char___init__impl__6a9atx(58)])), 2), take(split(was, charArrayOf([_Char___init__impl__6a9atx(58)])), 2))) {
          destination_0.n(element_0);
        }
      }
      tmp = take(plus(tmp_0, destination_0), 4);
    }
    _set_runs__9tk4cv(this, tmp);
    if (!(was == s)) {
      this.xr(s);
    }
  };
  protoOf(Save).yr = function (x) {
    return put(this, 'weave', x);
  };
  protoOf(Save).an = function () {
    return coerceIn(int(this, 'weave', 0), 0, 3);
  };
  protoOf(Save).zr = function (x) {
    return put(this, 'cast', x);
  };
  protoOf(Save).bn = function () {
    return coerceIn(int(this, 'cast', 0), 0, 6);
  };
  protoOf(Save).dn = function (x) {
    return put(this, 'scenery', x);
  };
  protoOf(Save).cn = function () {
    return coerceIn(int(this, 'scenery', -1), -1, 4);
  };
  protoOf(Save).za = function (k, d) {
    var tmp0_safe_receiver = this.ya_1.or('is_' + k);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver === '1';
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  };
  protoOf(Save).sn = function (k, d, x) {
    return this.ya_1.pr('is_' + k, x ? '1' : '0');
  };
  protoOf(Save).as = function () {
    return (int(this, 'gift_n', 0) % 7 | 0) + 1 | 0;
  };
  protoOf(Save).bs = function () {
    return int(this, 'gift_n', 0);
  };
  protoOf(Save).cs = function (today) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'gift_day', -9);
    return it < today || it > (today + 1 | 0);
  };
  protoOf(Save).ds = function (today, times) {
    var n = this.as();
    put(this, 'gift_day', today);
    put(this, 'gift_n', n);
    // Inline function 'kotlin.also' call
    var this_0 = get_GIFTS().p(n - 1 | 0);
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).es = function () {
    return int(this, 'str_tickets', 1);
  };
  protoOf(Save).fs = function () {
    return int(this, 'str_best', 0);
  };
  protoOf(Save).gs = function (today) {
    var tmp;
    if (int(this, 'str_n', 0) > 0) {
      // Inline function 'kotlin.let' call
      var it = int(this, 'str_day', -99);
      tmp = it === today || it === (today + 1 | 0);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Save).hs = function (today) {
    var n = int(this, 'str_n', 0);
    return n > 0 && missed(this, today) <= this.es() ? n : 0;
  };
  protoOf(Save).is = function (today) {
    if (int(this, 'str_lost_day', -99) === today)
      return int(this, 'str_lost', 0);
    var n = int(this, 'str_n', 0);
    return n >= 2 && this.hs(today) === 0 && missed(this, today) <= (this.es() + 2 | 0) ? n : 0;
  };
  protoOf(Save).js = function (today) {
    if (this.gs(today))
      return null;
    var before = this.hs(today);
    var used = before > 0 ? missed(this, today) : 0;
    var lost = before === 0 ? this.is(today) : 0;
    if (lost > 0) {
      put(this, 'str_lost', lost);
      put(this, 'str_lost_day', today);
    }
    var n = before + 1 | 0;
    var t = this.es() - used | 0;
    var won = (n % 7 | 0) === 0 && t < 2;
    if (won) {
      t = t + 1 | 0;
    }
    put(this, 'str_n', n);
    put(this, 'str_day', today);
    put(this, 'str_tickets', t);
    if (n > this.fs()) {
      put(this, 'str_best', n);
    }
    var prize = milestone(n);
    if (!(prize == null)) {
      hand(this, prize);
    }
    return new StreakDay(n, used, won, prize);
  };
  protoOf(Save).ks = function (today) {
    var n = this.is(today);
    if (n === 0)
      return null;
    var done = this.gs(today);
    put(this, 'str_n', n);
    put(this, 'str_day', today - 1 | 0);
    put(this, 'str_lost', 0);
    put(this, 'str_lost_day', -99);
    return done ? this.js(today) : null;
  };
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    Mode_UNTIE_instance = new Mode('UNTIE', 0, 'untie');
    Mode_CARGO_instance = new Mode('CARGO', 1, 'cargo');
    Mode_NET_instance = new Mode('NET', 2, 'net');
    Mode_SWAP_instance = new Mode('SWAP', 3, 'swap');
  }
  var Mode_UNTIE_instance;
  var Mode_CARGO_instance;
  var Mode_NET_instance;
  var Mode_SWAP_instance;
  function values() {
    static_init_3();
    return [Mode_UNTIE_getInstance(), Mode_CARGO_getInstance(), Mode_NET_getInstance(), Mode_SWAP_getInstance()];
  }
  function valueOf_0(value) {
    static_init_3();
    switch (value) {
      case 'UNTIE':
        return Mode_UNTIE_getInstance();
      case 'CARGO':
        return Mode_CARGO_getInstance();
      case 'NET':
        return Mode_NET_getInstance();
      case 'SWAP':
        return Mode_SWAP_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.untieropedock.core.Mode.' + value);
        break;
    }
  }
  function get_entries() {
    static_init_3();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Mode(name, ordinal, file) {
    Enum.call(this, name, ordinal);
    this.vm_1 = file;
  }
  function StreakDay(days, used, ticket, prize) {
    this.ls_1 = days;
    this.ms_1 = used;
    this.ns_1 = ticket;
    this.os_1 = prize;
  }
  function nextMilestone(n) {
    _init_properties_Save_kt__3e3icd();
    var k = n + 1 | 0;
    while (milestone(k) == null) {
      k = k + 1 | 0;
    }
    return k;
  }
  function milestone(n) {
    _init_properties_Save_kt__3e3icd();
    return n === 3 ? new Gift(50, Tool_HINT_getInstance(), 2) : n === 7 ? new Gift(100, Tool_CUT_getInstance(), 1) : n === 14 ? new Gift(150, Tool_PEG_getInstance(), 2) : n === 30 ? new Gift(300, Tool_CUT_getInstance(), 3) : n > 30 && (n % 30 | 0) === 0 ? new Gift(300, Tool_LIFT_getInstance(), 2) : null;
  }
  function get_tools(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    switch (_this__u8e3s4.r1_1) {
      case 0:
        return listOf_0([Tool_UNDO_getInstance(), Tool_PEG_getInstance(), Tool_CUT_getInstance(), Tool_HINT_getInstance()]);
      case 1:
        return listOf_0([Tool_BACK_getInstance(), Tool_HOOK_getInstance(), Tool_LIFT_getInstance(), Tool_HINT_getInstance()]);
      default:
        return listOf_0([Tool_UNDO_getInstance(), Tool_CUT_getInstance(), Tool_HINT_getInstance()]);
    }
  }
  function get_free(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    return _this__u8e3s4.lo_1 === 0;
  }
  function Tool_UNDO_getInstance() {
    static_init_2();
    return Tool_UNDO_instance;
  }
  function Tool_HINT_getInstance() {
    static_init_2();
    return Tool_HINT_instance;
  }
  function Tool_CUT_getInstance() {
    static_init_2();
    return Tool_CUT_instance;
  }
  function Tool_PEG_getInstance() {
    static_init_2();
    return Tool_PEG_instance;
  }
  function Tool_BACK_getInstance() {
    static_init_2();
    return Tool_BACK_instance;
  }
  function Tool_HOOK_getInstance() {
    static_init_2();
    return Tool_HOOK_instance;
  }
  function Tool_LIFT_getInstance() {
    static_init_2();
    return Tool_LIFT_instance;
  }
  function Mode_UNTIE_getInstance() {
    static_init_3();
    return Mode_UNTIE_instance;
  }
  function Mode_CARGO_getInstance() {
    static_init_3();
    return Mode_CARGO_instance;
  }
  function Mode_NET_getInstance() {
    static_init_3();
    return Mode_NET_instance;
  }
  function Mode_SWAP_getInstance() {
    static_init_3();
    return Mode_SWAP_instance;
  }
  var properties_initialized_Save_kt_xyscdd;
  function _init_properties_Save_kt__3e3icd() {
    if (!properties_initialized_Save_kt_xyscdd) {
      properties_initialized_Save_kt_xyscdd = true;
      GIFTS = listOf_0([new Gift(30), new Gift(20, Tool_HINT_getInstance(), 1), new Gift(50), new Gift(30, Tool_BACK_getInstance(), 2), new Gift(70), new Gift(40, Tool_PEG_getInstance(), 1), new Gift(120, Tool_CUT_getInstance(), 1)]);
    }
  }
  function hop($this, u, high) {
    if (u <= 0 || u > 1.5)
      return Unit_instance;
    var air = 0.36;
    var down = 0.11;
    if (u < down) {
      // Inline function 'kotlin.math.sin' call
      var x = u / down * 3.141592653589793 / 2;
      var s = Math.sin(x);
      $this.ws_1 = $this.ws_1 * (1 - 0.17 * s);
      $this.vs_1 = $this.vs_1 * (1 + 0.12 * s);
    } else if (u < down + air) {
      var p = (u - down) / air;
      $this.us_1 = $this.us_1 - high * 4 * p * (1 - p);
      // Inline function 'kotlin.math.abs' call
      var x_0 = 1 - 2 * p;
      var fast = Math.abs(x_0);
      var s_0 = -0.17 * (1 - smooth($this, p / 0.18)) + 0.1 * fast * smooth($this, p / 0.18);
      $this.ws_1 = $this.ws_1 * (1 + s_0);
      $this.vs_1 = $this.vs_1 * (1 - 0.7 * s_0);
    } else {
      var q = u - down - air;
      var r = 1 - smooth($this, q / 0.07);
      spring($this, q, 0.13, -0.18, 1 - r);
      $this.ws_1 = $this.ws_1 * (1 + 0.1 * r);
      $this.vs_1 = $this.vs_1 * (1 - 0.07 * r);
    }
  }
  function spring($this, u, w, h, on) {
    on = on === VOID ? smooth($this, u / 0.05) : on;
    if (u <= 0)
      return Unit_instance;
    // Inline function 'kotlin.math.exp' call
    var x = -8 * u;
    var tmp = Math.exp(x);
    // Inline function 'kotlin.math.cos' call
    var x_0 = 21 * u;
    var k = tmp * Math.cos(x_0) * on;
    $this.vs_1 = $this.vs_1 * (1 + w * k);
    $this.ws_1 = $this.ws_1 * (1 + h * k);
  }
  function smooth($this, x) {
    // Inline function 'kotlin.let' call
    var it = coerceIn_0(x, 0.0, 1.0);
    return it * it * (3 - 2 * it);
  }
  function pop($this, p) {
    var tmp;
    if (p <= 0) {
      tmp = 0.0;
    } else if (p >= 1) {
      tmp = 1.0;
    } else {
      // Inline function 'kotlin.let' call
      var it = p - 1;
      tmp = 1 + 2.7 * it * it * it + 1.7 * it * it;
    }
    return tmp;
  }
  function place($this, x, y, turn, w, h) {
    var r = turn * 3.141592653589793 / 180;
    // Inline function 'kotlin.math.cos' call
    var c = Math.cos(r);
    // Inline function 'kotlin.math.sin' call
    var s = Math.sin(r);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([c * w, s * w, -s * h, c * h, x, y]);
  }
  function put_0($this, slot, from, m, x, y, turn, w, h, solid) {
    var sw = $this.ps_1[from + 2 | 0];
    var sh = $this.ps_1[from + 3 | 0];
    var p = place($this, x, y, turn, w, h);
    p[4] = p[4] - (p[0] * sw + p[2] * sh) / 2;
    p[5] = p[5] - (p[1] * sw + p[3] * sh) / 2;
    var o = imul(slot, 11);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.ts_1[o + i | 0] = $this.ps_1[from + i | 0];
      }
       while (inductionVariable <= 3);
    $this.ts_1[o + 4 | 0] = m[0] * p[0] + m[2] * p[1];
    $this.ts_1[o + 5 | 0] = m[1] * p[0] + m[3] * p[1];
    $this.ts_1[o + 6 | 0] = m[0] * p[2] + m[2] * p[3];
    $this.ts_1[o + 7 | 0] = m[1] * p[2] + m[3] * p[3];
    $this.ts_1[o + 8 | 0] = m[0] * p[4] + m[2] * p[5] + m[4];
    $this.ts_1[o + 9 | 0] = m[1] * p[4] + m[3] * p[5] + m[5];
    $this.ts_1[o + 10 | 0] = solid;
  }
  function Companion_14() {
    this.xs_1 = 1186.0;
    this.ys_1 = 430.0;
    this.zs_1 = 11;
    this.at_1 = 60.0;
    this.bt_1 = 80.0;
    this.ct_1 = 200.0;
    this.dt_1 = 1.4;
    this.et_1 = 10.0;
    this.ft_1 = 1.0;
    this.gt_1 = 5.2;
    this.ht_1 = 230.0;
    this.it_1 = -99.0;
  }
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Wordmark$tap$lambda(this$0, $x, $y) {
    return function (i) {
      var o = imul(i, 17);
      var tmp0 = this$0.ps_1[o] - $x;
      // Inline function 'kotlin.math.hypot' call
      var y = this$0.ps_1[o + 1 | 0] - this$0.ps_1[o + 4 | 0] / 2 - $y;
      return hypot(tmp0, y);
    };
  }
  function Wordmark() {
    this.ps_1 = WordmarkArt_getInstance().mt_1;
    this.qs_1 = this.ps_1.length / 17 | 0;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.qs_1;
    var tmp_2 = new Float32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      var tmp_3 = tmp_0;
      var tmp0 = until(0, this.qs_1);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.count' call
        var tmp_4;
        if (isInterface(tmp0, Collection)) {
          tmp_4 = tmp0.q();
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$1 = 0;
          break $l$block;
        }
        var count = 0;
        var inductionVariable = tmp0.t_1;
        var last = tmp0.u_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var it = element;
            if (this.ps_1[imul(it, 17)] < this.ps_1[imul(tmp_3, 17)]) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
           while (!(element === last));
        tmp$ret$1 = count;
      }
      tmp_2[tmp_3] = tmp$ret$1 * 0.075;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.rs_1 = tmp_2;
    var tmp_5 = this;
    var tmp_6 = 0;
    var tmp_7 = this.qs_1;
    var tmp_8 = new Float32Array(tmp_7);
    while (tmp_6 < tmp_7) {
      tmp_8[tmp_6] = -99.0;
      tmp_6 = tmp_6 + 1 | 0;
    }
    tmp_5.ss_1 = tmp_8;
    this.ts_1 = new Float32Array(imul(imul(2, this.qs_1), 11));
    this.us_1 = 0.0;
    this.vs_1 = 1.0;
    this.ws_1 = 1.0;
  }
  protoOf(Wordmark).nt = function (x, y, t) {
    var near = Wordmark$tap$lambda(this, x, y);
    var tmp0 = until(0, this.qs_1);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = tmp0.f();
      if (!iterator.g()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var minElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$0 = minElem;
        break $l$block_0;
      }
      var minValue = near(minElem);
      do {
        var e = iterator.h();
        var v = near(e);
        if (compareTo_0(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$0 = minElem;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var hit = tmp;
    if (near(hit) > this.ps_1[imul(hit, 17) + 4 | 0] * 0.8)
      return -1;
    var inductionVariable = 0;
    var last = this.qs_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (t - this.ss_1[i] > 1.0) {
          // Inline function 'kotlin.math.abs' call
          var x_0 = this.ps_1[imul(i, 17)] - this.ps_1[imul(hit, 17)];
          var tmp$ret$1 = Math.abs(x_0);
          this.ss_1[i] = t + tmp$ret$1 * 9.0E-4;
        }
      }
       while (inductionVariable < last);
    return hit;
  };
  protoOf(Wordmark).ot = function (t) {
    var still = t < 0;
    var inductionVariable = 0;
    var last = this.qs_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var o = imul(i, 17);
        var buoy = this.ps_1[o + 13 | 0] === 0.0;
        var clock = still ? -1.0 : t - 1.4;
        var c = clock < 0 ? -1.0 : clock % 10.0;
        var off = c - 1.0 - this.rs_1[i];
        var on = c - 5.2 - this.rs_1[i];
        var loose = c < 0 ? 0.0 : smooth(this, off / 0.5) * (1 - smooth(this, (on - 0.1) / 0.25));
        this.us_1 = 0.0;
        this.vs_1 = 1.0;
        this.ws_1 = 1.0;
        if (c >= 0) {
          hop(this, off, o < 153 ? 50.0 : 38.0);
        }
        if (!still) {
          hop(this, t - this.ss_1[i], 34.0);
        }
        if (on > 0.2) {
          spring(this, on - 0.2, -0.1, 0.07);
        }
        var born = still ? 1.0 : pop(this, (t - this.rs_1[i] * 0.7) / 0.42);
        var sway = (1 + 0.9 * loose) * (still ? 0.0 : smooth(this, (t - this.rs_1[i]) / 0.8));
        var tmp = this.us_1 - coerceAtLeast_1(1 - born, 0.0) * 40;
        var tmp_0 = 6 * sway;
        // Inline function 'kotlin.math.sin' call
        var x = 2 * 3.141592653589793 * t / 3.1 - this.ps_1[o] * 0.0075;
        var dy = tmp + tmp_0 * Math.sin(x);
        var tmp_1 = this.ps_1[o + 2 | 0];
        var tmp_2 = (buoy ? 1.2 : 2.0) * sway;
        // Inline function 'kotlin.math.sin' call
        var x_0 = 2 * 3.141592653589793 * t / 3.7 - this.ps_1[o] * 0.006 + 1;
        var turn = tmp_1 + tmp_2 * Math.sin(x_0);
        var roll = !buoy || c < 0 ? 0.0 : 360 * smooth(this, off / 0.95) - 360 * smooth(this, on / 0.95);
        var m = place(this, this.ps_1[o], this.ps_1[o + 1 | 0] + dy, turn, this.vs_1 * born, this.ws_1 * born);
        var tmp_3 = o + 5 | 0;
        var tmp_4 = this.ps_1[o + 9 | 0];
        var tmp_5 = this.ps_1[o + 10 | 0];
        var tmp_6;
        if (buoy) {
          var tmp_7 = 5 * sway;
          // Inline function 'kotlin.math.sin' call
          var x_1 = 2 * 3.141592653589793 * t / 4.3;
          tmp_6 = tmp_7 * Math.sin(x_1);
        } else {
          tmp_6 = 0.0;
        }
        put_0(this, i, tmp_3, m, tmp_4, tmp_5, roll + tmp_6, 1.0, 1.0, 1.0);
        var fall = off - 0.2;
        var k = this.qs_1 + i | 0;
        if (buoy) {
          this.ts_1[imul(k, 11) + 10 | 0] = 0.0;
        } else if (c >= 0 && fall > 0 && on < 0) {
          var a = 1 - smooth(this, (fall - 0.32) / 0.3);
          var side = (i % 2 | 0) === 0 ? 1 : -1;
          put_0(this, k, o + 11 | 0, place(this, this.ps_1[o], this.ps_1[o + 1 | 0], this.ps_1[o + 2 | 0], 1.0, 1.0), this.ps_1[o + 15 | 0] + imul(side, 46) * fall, this.ps_1[o + 16 | 0] - 34 + coerceAtMost_0(560 * fall * fall, 230.0), imul(side, 62) * fall, 1 + 0.5 * fall, 1 - 0.25 * fall, coerceAtLeast_1(a, 0.0));
        } else if (c >= 0 && rangeUntil(0.0, 0.24).b8(on)) {
          var p = on / 0.24;
          var s = 1.85 - 0.85 * p * p;
          put_0(this, k, o + 11 | 0, m, this.ps_1[o + 15 | 0], this.ps_1[o + 16 | 0], (1 - p) * -22, s, s, smooth(this, p * 2.2));
        } else {
          var q = on - 0.24;
          var tmp_8;
          if (c >= 0 && q > 0) {
            // Inline function 'kotlin.math.exp' call
            var x_2 = -9 * q;
            var tmp_9 = 0.13 * Math.exp(x_2);
            // Inline function 'kotlin.math.cos' call
            var x_3 = 24 * q;
            tmp_8 = 1 - tmp_9 * Math.cos(x_3);
          } else {
            tmp_8 = 1.0;
          }
          var s_0 = tmp_8;
          put_0(this, k, o + 11 | 0, m, this.ps_1[o + 15 | 0], this.ps_1[o + 16 | 0], 0.0, s_0, s_0, 1.0);
        }
      }
       while (inductionVariable < last);
    return this.ts_1;
  };
  function WordmarkArt() {
    WordmarkArt_instance = this;
    this.jt_1 = 1186.0;
    this.kt_1 = 430.0;
    this.lt_1 = 17;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.mt_1 = new Float32Array([86.5, 216.2, -4.0, 134.6, 177.3, 138.0, 234.0, 145.0, 191.0, -0.2, -86.9, 476.0, 429.0, 77.0, 65.0, -37.0, -86.5, 225.0, 203.7, -2.9, 132.4, 175.6, 423.0, 234.0, 143.0, 190.0, 0.0, -86.0, 181.0, 429.0, 147.0, 69.0, -0.7, -73.3, 357.9, 195.4, -1.8, 123.2, 176.0, 569.0, 234.0, 134.0, 190.0, -0.4, -86.2, 922.0, 429.0, 73.0, 61.0, -0.2, -78.1, 452.2, 191.7, -1.1, 55.4, 176.0, 706.0, 234.0, 66.0, 190.0, 0.2, -86.2, 773.0, 429.0, 72.0, 64.0, 0.4, -83.4, 538.8, 190.0, -0.4, 107.8, 175.1, 775.0, 234.0, 118.0, 189.0, 0.0, -85.8, 556.0, 429.0, 104.0, 65.0, -8.8, -83.2, 710.9, 191.1, 0.9, 122.3, 177.8, 2.0, 234.0, 133.0, 192.0, 0.0, -87.1, 2.0, 507.0, 70.0, 60.0, -34.8, -93.3, 848.5, 196.4, 2.0, 143.0, 180.0, 741.0, 2.0, 153.0, 194.0, 0.0, -88.2, 848.0, 429.0, 71.0, 64.0, -41.1, -84.5, 986.6, 205.7, 3.1, 123.2, 177.8, 286.0, 234.0, 134.0, 191.0, 0.4, -87.3, 75.0, 507.0, 73.0, 59.0, -32.1, -87.8, 1110.0, 217.3, 4.1, 113.5, 175.1, 896.0, 234.0, 124.0, 189.0, -0.2, -85.8, 663.0, 429.0, 107.0, 65.0, -8.4, -82.7, 323.4, 416.8, 0.0, 164.6, 208.1, 389.0, 2.0, 175.0, 222.0, 0.2, -102.5, 90.0, 429.0, 88.0, 73.0, -47.7, -99.9, 511.5, 416.8, 0.0, 201.5, 215.2, 2.0, 2.0, 209.0, 229.0, 0.9, -105.6, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 698.0, 416.8, 0.0, 161.5, 210.3, 214.0, 2.0, 172.0, 224.0, 0.0, -103.6, 2.0, 429.0, 85.0, 75.0, -45.3, -97.9, 864.2, 416.8, 0.0, 161.0, 206.8, 567.0, 2.0, 171.0, 221.0, 0.0, -101.6, 331.0, 429.0, 142.0, 68.0, -18.5, -97.9]);
  }
  var WordmarkArt_instance;
  function WordmarkArt_getInstance() {
    if (WordmarkArt_instance == null)
      new WordmarkArt();
    return WordmarkArt_instance;
  }
  function f($this, a, b) {
    return a + (b - a) * $this.iu_1.lu();
  }
  function add_0($this, k, px, py, pz, ax, ay, az, t, a, b, c, al, g, d, sp) {
    al = al === VOID ? 1.0 : al;
    g = g === VOID ? 0.0 : g;
    d = d === VOID ? 0.0 : d;
    sp = sp === VOID ? 0.0 : sp;
    var i = $this.hu_1;
    $this.hu_1 = ($this.hu_1 + 1 | 0) % $this.pt_1 | 0;
    $this.eu_1[i] = k;
    $this.qt_1[i] = px;
    $this.rt_1[i] = py;
    $this.st_1[i] = pz;
    $this.tt_1[i] = ax;
    $this.ut_1[i] = ay;
    $this.vt_1[i] = az;
    $this.wt_1[i] = 0.0;
    $this.xt_1[i] = t;
    $this.yt_1[i] = a;
    $this.zt_1[i] = b;
    $this.au_1[i] = c;
    $this.bu_1[i] = al;
    $this.fu_1[i] = g;
    $this.gu_1[i] = d;
    $this.cu_1[i] = f($this, 0.0, 6.28);
    $this.du_1[i] = sp;
  }
  function smoke($this, px, py, pz, count, spread, size, c, up) {
    c = c === VOID ? 16777215 : c;
    up = up === VOID ? 1.2 : up;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.3, 1.0) * spread;
        // Inline function 'kotlin.math.cos' call
        var tmp = px + Math.cos(a) * 0.15;
        // Inline function 'kotlin.math.sin' call
        var tmp_0 = pz + Math.sin(a) * 0.15;
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = Math.cos(a) * v;
        var tmp_2 = f($this, 0.3, 1.0) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        add_0($this, 0, tmp, py, tmp_0, tmp_1, tmp_2, tmp$ret$5 * v, f($this, 0.35, 0.7), size * f($this, 0.4, 0.6), size * f($this, 0.9, 1.3), c, 0.95, -0.4, 3.2, f($this, -1.0, 1.0));
      }
       while (inductionVariable < count);
  }
  function stars($this, px, py, pz, count, speed, size, c) {
    c = c === VOID ? 16766774 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.5, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f($this, 0.5, 1.1) * speed;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 1, px, py, pz, tmp, tmp_0, tmp$ret$3 * v * 0.8, f($this, 0.5, 0.85), size * f($this, 0.7, 1.1), 0.0, c, 1.0, 13.0, 1.4, f($this, -7.0, 7.0));
      }
       while (inductionVariable < count);
  }
  function paper($this, px, py, pz, count, speed, up, c) {
    c = c === VOID ? -1 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.2, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f($this, 0.6, 1.1) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 2, px, py, pz, tmp, tmp_0, tmp$ret$3 * v, f($this, 0.9, 1.7), f($this, 0.13, 0.2), 0.1, c >= 0 && $this.iu_1.em(3) > 0 ? c : get_PAINT()[$this.iu_1.em(8)], 1.0, 9.0, 1.5, f($this, -9.0, 9.0));
      }
       while (inductionVariable < count);
  }
  function Companion_15() {
    this.mu_1 = 0;
    this.nu_1 = 1;
    this.ou_1 = 2;
    this.pu_1 = 3;
    this.qu_1 = 4;
  }
  var Companion_instance_15;
  function Companion_getInstance_15() {
    return Companion_instance_15;
  }
  function Fx() {
    this.pt_1 = 520;
    this.qt_1 = new Float32Array(this.pt_1);
    this.rt_1 = new Float32Array(this.pt_1);
    this.st_1 = new Float32Array(this.pt_1);
    this.tt_1 = new Float32Array(this.pt_1);
    this.ut_1 = new Float32Array(this.pt_1);
    this.vt_1 = new Float32Array(this.pt_1);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.pt_1;
    var tmp_2 = new Float32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = 9.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.wt_1 = tmp_2;
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = this.pt_1;
    var tmp_6 = new Float32Array(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = 1.0;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.xt_1 = tmp_6;
    this.yt_1 = new Float32Array(this.pt_1);
    this.zt_1 = new Float32Array(this.pt_1);
    this.au_1 = new Int32Array(this.pt_1);
    this.bu_1 = new Float32Array(this.pt_1);
    this.cu_1 = new Float32Array(this.pt_1);
    this.du_1 = new Float32Array(this.pt_1);
    this.eu_1 = new Int32Array(this.pt_1);
    this.fu_1 = new Float32Array(this.pt_1);
    this.gu_1 = new Float32Array(this.pt_1);
    this.hu_1 = 0;
    this.iu_1 = new SplittableRandom(new Long(7, 0));
    this.ju_1 = 0.0;
    this.ku_1 = 0.0;
  }
  protoOf(Fx).ru = function (q) {
    var inductionVariable = 0;
    var last = q.wl_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = q.rl_1[i];
        var b = q.sl_1[i];
        var c = q.tl_1[i];
        var tmp;
        var containsUpper = get_PAINT().length - 1 | 0;
        var containsArg = q.ul_1[i];
        if (0 <= containsArg ? containsArg <= containsUpper : false) {
          tmp = get_PAINT()[q.ul_1[i]];
        } else {
          tmp = 16777215;
        }
        var p = tmp;
        var v = q.vl_1[i];
        switch (q.ql_1[i].r1_1) {
          case 1:
            add_0(this, 4, a, 0.5 + 0.06, c, 0.0, 0.0, 0.0, 0.3, 0.2, 1.1, p, 0.8);
            smoke(this, a, 0.5 + 0.1, c, 2, 1.0, 0.3);
            break;
          case 3:
            add_0(this, 4, a, 0.5 + 0.06, c, 0.0, 0.0, 0.0, 0.38, 0.25, 1.35, 16777215, 0.9);
            smoke(this, a, 0.5 + 0.1, c, 5, 1.9, 0.34);
            if (v > 0.0) {
              stars(this, a, b + 0.4, c, 6, 4.0, 0.34);
            }

            break;
          case 5:
            add_0(this, 4, a, 0.5 + 0.06, c, 0.0, 0.0, 0.0, 0.4, 0.3, 1.6, p, 0.8);
            break;
          case 6:
            add_0(this, 3, a, b + 0.2, c, 0.0, 0.0, 0.0, 0.16, 0.3, 0.9, 16765128, 0.8);
            if (v > 0.0) {
              // Inline function 'kotlin.repeat' call
              var inductionVariable_0 = 0;
              if (inductionVariable_0 < 3)
                do {
                  var index = inductionVariable_0;
                  inductionVariable_0 = inductionVariable_0 + 1 | 0;
                  add_0(this, 2, a + f(this, -0.2, 0.2), b + 0.2, c, f(this, -1.6, 1.6), f(this, 2.0, 4.0), f(this, -1.6, 1.6), 0.5, 0.1, 0.04, 12446719, 0.95, 16.0, 0.8, f(this, -9.0, 9.0));
                }
                 while (inductionVariable_0 < 3);
            }

            break;
          case 7:
            // Inline function 'kotlin.math.min' call

            var k = Math.min(5.0, v);
            add_0(this, 3, a, b + 0.3, c, 0.0, 0.0, 0.0, 0.24, 0.8, 2.6 + 0.3 * k, 16774860);
            add_0(this, 4, a, b, c, 0.0, 0.0, 0.0, 0.42, 0.4, 2.4 + 0.3 * k, p, 0.9);
            stars(this, a, b + 0.2, c, 5 + imul(2, numberToInt(k)) | 0, 4.4 + 0.3 * k, 0.36);
            paper(this, a, b + 0.2, c, 6 + imul(2, numberToInt(k)) | 0, 3.0, 6.5, p);
            var tmp_0 = this;
            var tmp0 = this.ju_1;
            // Inline function 'kotlin.math.max' call

            var b_0 = 0.025 + 0.012 * k;
            tmp_0.ju_1 = Math.max(tmp0, b_0);
            break;
          case 9:
            smoke(this, a, b, c, 4, 1.6, 0.4);
            stars(this, a, b + 0.2, c, 3 + coerceAtMost(numberToInt(v), 4) | 0, 3.2, 0.28, p);
            add_0(this, 4, a, b, c, 0.0, 0.0, 0.0, 0.32, 0.3, 1.5, 16773542, 0.8);
            break;
          case 12:
            smoke(this, a, b + 0.1, c, 3, 1.3, 0.3);
            add_0(this, 4, a, 0.5 + 0.1, c, 0.0, 0.0, 0.0, 0.3, 0.3, 1.2, p, 0.7);
            break;
          case 10:
            add_0(this, 4, a, 0.2, c, 0.0, 0.0, 0.0, 0.5, 0.6, 4.0, 16773542, 0.9);
            add_0(this, 3, a, b + 0.3, c, 0.0, 0.0, 0.0, 0.24, 1.0, 3.8, 16774860);
            stars(this, a, b + 0.3, c, 10, 5.2, 0.42);
            paper(this, a, b + 0.3, c, 16, 3.4, 7.5, p);
            var tmp_1 = this;
            // Inline function 'kotlin.math.max' call

            var a_0 = this.ju_1;
            tmp_1.ju_1 = Math.max(a_0, 0.05);
            break;
          case 11:
            smoke(this, a, 0.2, c + (v > 0.0 ? 0.0 : 1.5), 8, 2.6, 0.8);
            add_0(this, 4, a, 0.1, c, 0.0, 0.0, 0.0, 0.8, 0.8, 5.0, 16777215, 0.6);
            break;
          case 22:
            smoke(this, a, b, c, v > 0.5 ? 2 : 1, 1.0, 0.3 + 0.4 * v, 16186623, 0.7);
            break;
          case 13:
            smoke(this, a, b, c, 3, 1.6, 0.5, 14677247);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_1 = 0;
            if (inductionVariable_1 < 7)
              do {
                var index_0 = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var t = f(this, 0.0, 6.28);
                // Inline function 'kotlin.math.cos' call
                var tmp_2 = Math.cos(t) * 2.4;
                var tmp_3 = f(this, 2.0, 5.0);
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$8 = Math.sin(t);
                add_0(this, 2, a, b, c, tmp_2, tmp_3, tmp$ret$8 * 2.4, f(this, 0.5, 0.9), f(this, 0.1, 0.2), 0.05, 10872063, 0.95, 16.0, 0.8, f(this, -9.0, 9.0));
              }
               while (inductionVariable_1 < 7);
            break;
          case 14:
            // Inline function 'kotlin.repeat' call

            var inductionVariable_2 = 0;
            if (inductionVariable_2 < 3)
              do {
                var index_1 = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                add_0(this, 2, a + f(this, -0.5, 0.5), b, c, f(this, -1.6, 1.6), f(this, 2.0, 4.0), f(this, -1.6, 1.6), 0.5, 0.12, 0.04, 12446719, 0.95, 16.0, 0.8, f(this, -9.0, 9.0));
              }
               while (inductionVariable_2 < 3);
            break;
          case 16:
            // Inline function 'kotlin.math.max' call

            var tmp$ret$11 = Math.max(v, 0.4);
            smoke(this, a, b, c, numberToInt(5 * tmp$ret$11), 1.8, 0.6);
            stars(this, a, b, c, 3, 2.8, 0.28, p);
            break;
          case 15:
            add_0(this, 4, a, 0.5 + 0.08, c, 0.0, 0.0, 0.0, 0.5, 0.4, 2.4, 16769131);
            stars(this, a, b + 0.2, c, 8, 4.0, 0.34);
            smoke(this, a, b, c, 4, 1.8, 0.4);
            break;
          case 17:
            add_0(this, 3, a, b + 0.3, c, 0.0, 0.0, 0.0, 0.16, 0.5, 2.4, 16777215);
            stars(this, a, b + 0.2, c, 6, 4.0, 0.3, 16777215);
            paper(this, a, b + 0.2, c, 8, 3.0, 5.0, p);
            var tmp_4 = this;
            // Inline function 'kotlin.math.max' call

            var a_1 = this.ju_1;
            tmp_4.ju_1 = Math.max(a_1, 0.06);
            break;
          case 0:
            smoke(this, a, b, c, 4, 1.8, 0.5);
            break;
          case 20:
            this.ku_1 = 1.6;
            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).su = function (dt, f0) {
    var tmp = this;
    var tmp_0 = this.ju_1;
    // Inline function 'kotlin.math.exp' call
    var x = -dt * 11.0;
    tmp.ju_1 = tmp_0 * Math.exp(x);
    if (this.ku_1 > 0.0) {
      var was = this.ku_1;
      this.ku_1 = this.ku_1 - dt;
      var m = (f0[1] + f0[3]) / 2;
      if (!(numberToInt(was * 9) === numberToInt(this.ku_1 * 9))) {
        var low = m + (f0[3] - f0[1]) * 0.28;
        paper(this, f0[0] + 0.6, 1.0, low, 9, 4.4, 14.0);
        paper(this, f0[2] - 0.6, 1.0, low, 9, 4.4, 14.0);
        stars(this, f(this, f0[0], f0[2]) * 0.8, 2.0, m + f(this, -0.35, 0.35) * (f0[3] - f0[1]), 3, 5.0, 0.42);
      }
    }
    var inductionVariable = 0;
    var last = this.pt_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.wt_1[i] < this.xt_1[i]) {
          var _array__4zh2yp = this.wt_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          // Inline function 'kotlin.math.exp' call
          var x_0 = -this.gu_1[i] * dt;
          var d = Math.exp(x_0);
          var _array__4zh2yp_0 = this.tt_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] * d;
          var _array__4zh2yp_1 = this.vt_1;
          _array__4zh2yp_1[i] = _array__4zh2yp_1[i] * d;
          this.ut_1[i] = this.ut_1[i] * d - this.fu_1[i] * dt;
          var _array__4zh2yp_2 = this.qt_1;
          _array__4zh2yp_2[i] = _array__4zh2yp_2[i] + this.tt_1[i] * dt;
          var _array__4zh2yp_3 = this.rt_1;
          _array__4zh2yp_3[i] = _array__4zh2yp_3[i] + this.ut_1[i] * dt;
          var _array__4zh2yp_4 = this.st_1;
          _array__4zh2yp_4[i] = _array__4zh2yp_4[i] + this.vt_1[i] * dt;
          var _array__4zh2yp_5 = this.cu_1;
          _array__4zh2yp_5[i] = _array__4zh2yp_5[i] + this.du_1[i] * dt;
          if (this.rt_1[i] < 0.08 && !(this.eu_1[i] === 4)) {
            this.rt_1[i] = 0.08;
            this.ut_1[i] = -this.ut_1[i] * 0.25;
            var _array__4zh2yp_6 = this.tt_1;
            _array__4zh2yp_6[i] = _array__4zh2yp_6[i] * 0.8;
            var _array__4zh2yp_7 = this.vt_1;
            _array__4zh2yp_7[i] = _array__4zh2yp_7[i] * 0.8;
          }
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).tu = function (b) {
    var inductionVariable = 0;
    var last = this.pt_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.wt_1[i] < this.xt_1[i]) {
          var t = this.wt_1[i] / this.xt_1[i];
          var tmp;
          switch (this.eu_1[i]) {
            case 0:
              tmp = 1 - (1 - t) * (1 - t);
              break;
            case 1:
              tmp = t * t * t;
              break;
            case 2:
              // Inline function 'kotlin.math.max' call

              var b_0 = t * 4 - 3;
              tmp = Math.max(0.0, b_0);
              break;
            default:
              tmp = 1 - (1 - t) * (1 - t) * (1 - t);
              break;
          }
          var grow = tmp;
          var s = this.yt_1[i] + (this.zt_1[i] - this.yt_1[i]) * grow;
          var tmp_0 = this.bu_1[i];
          var tmp_1;
          switch (this.eu_1[i]) {
            case 0:
              // Inline function 'kotlin.math.min' call

              var b_1 = (1 - t) * 1.6;
              tmp_1 = 0.78 * Math.min(1.0, b_1);
              break;
            case 3:
              tmp_1 = 1 - t;
              break;
            case 4:
              tmp_1 = 1 - t * t;
              break;
            default:
              // Inline function 'kotlin.math.min' call

              var b_2 = (1 - t) * 6;
              tmp_1 = Math.min(1.0, b_2);
              break;
          }
          var a = tmp_0 * tmp_1;
          b.zu(this.qt_1[i], this.rt_1[i], this.st_1[i], s, red(this.au_1[i]), green(this.au_1[i]), blue(this.au_1[i]), a, this.cu_1[i], this.eu_1[i], t, this.wt_1[i] * 9.0 + i);
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).r3 = function () {
    fill_0(this.wt_1, 9.0);
    this.ju_1 = 0.0;
    this.ku_1 = 0.0;
  };
  function Glyphs() {
    this.av_1 = 10;
    this.bv_1 = 11;
    this.cv_1 = 12;
    this.dv_1 = 13;
    this.ev_1 = 14;
    this.fv_1 = 15;
    this.gv_1 = 16;
    this.hv_1 = 17;
    this.iv_1 = 18;
    this.jv_1 = 24;
    this.kv_1 = 0.4883;
    this.lv_1 = 0.125;
    this.mv_1 = 9.765625E-4;
  }
  protoOf(Glyphs).nv = function (b, i, x, y, z, size, color, alpha, ox, oy, ground) {
    var u = (i % 8 | 0) * 0.125;
    var v = (i / 8 | 0) * 0.125;
    b.ov(x, y, z, ground ? 1.0 : 0.0, ox, oy, size, size, u + 9.765625E-4, v + 9.765625E-4, u + 0.125 - 9.765625E-4, v + 0.125 - 9.765625E-4, red(color), green(color), blue(color), alpha);
  };
  protoOf(Glyphs).pv = function (b, i, x, y, z, size, color, alpha, ox, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    ox = ox === VOID ? 0.0 : ox;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.nv(b, i, x, y, z, size, color, alpha, ox, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.nv.call(this, b, i, x, y, z, size, color, alpha, ox, oy, ground);
    }
    return tmp;
  };
  protoOf(Glyphs).qv = function (b, value, x, y, z, size, color, alpha, oy, ground) {
    var n = 1;
    var t = value;
    while (t >= 10) {
      t = t / 10 | 0;
      n = n + 1 | 0;
    }
    var step = 0.4883 * size * 1.86;
    t = value;
    var inductionVariable = n - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        this.nv(b, t % 10 | 0, x, y, z, size, color, alpha, (k - (n - 1 | 0) / 2.0) * step, oy, ground);
        t = t / 10 | 0;
      }
       while (0 <= inductionVariable);
  };
  protoOf(Glyphs).rv = function (b, value, x, y, z, size, color, alpha, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.qv(b, value, x, y, z, size, color, alpha, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.qv.call(this, b, value, x, y, z, size, color, alpha, oy, ground);
    }
    return tmp;
  };
  var Glyphs_instance;
  function Glyphs_getInstance() {
    return Glyphs_instance;
  }
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    Blend_NONE_instance = new Blend('NONE', 0);
    Blend_ALPHA_instance = new Blend('ALPHA', 1);
    Blend_PREMULTIPLIED_instance = new Blend('PREMULTIPLIED', 2);
  }
  var Blend_NONE_instance;
  var Blend_ALPHA_instance;
  var Blend_PREMULTIPLIED_instance;
  function Blend(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    Cull_NONE_instance = new Cull('NONE', 0);
    Cull_BACK_instance = new Cull('BACK', 1);
    Cull_FRONT_instance = new Cull('FRONT', 2);
  }
  var Cull_NONE_instance;
  var Cull_BACK_instance;
  var Cull_FRONT_instance;
  function Cull(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function int_0($this, b, o) {
    return b[o] & 255 | (b[o + 1 | 0] & 255) << 8 | (b[o + 2 | 0] & 255) << 16 | b[o + 3 | 0] << 24;
  }
  function Companion_16() {
    this.sv_1 = 24;
  }
  protoOf(Companion_16).tv = function (gpu, b) {
    return new Shape(gpu, b, int_0(this, b, 4), int_0(this, b, 8));
  };
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function Shape(gpu, data, vertices, indices) {
    this.uv_1 = gpu;
    this.vv_1 = indices;
    this.wv_1 = this.uv_1.xv(data, 12, imul(vertices, 24), 12 + imul(vertices, 24) | 0, imul(this.vv_1, 2));
  }
  protoOf(Shape).yv = function () {
    return this.uv_1.zv(this.wv_1);
  };
  function Batch(shape, shadow) {
    shadow = shadow === VOID ? null : shadow;
    this.uu_1 = shape;
    this.vu_1 = shadow;
    this.wu_1 = new Float32Array(512);
    this.xu_1 = 0;
    this.yu_1 = 0;
  }
  protoOf(Batch).ov = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3) {
    if (imul(this.xu_1, 16) === this.wu_1.length)
      this.wu_1 = copyOf_3(this.wu_1, imul(this.wu_1.length, 2));
    var d = this.wu_1;
    var _unary__edvuaz = this.xu_1;
    this.xu_1 = _unary__edvuaz + 1 | 0;
    var o = imul(_unary__edvuaz, 16);
    d[o] = x;
    d[o + 1 | 0] = y;
    d[o + 2 | 0] = z;
    d[o + 3 | 0] = yaw;
    d[o + 4 | 0] = scale;
    d[o + 5 | 0] = pitch;
    d[o + 6 | 0] = roll;
    d[o + 7 | 0] = squash;
    d[o + 8 | 0] = r;
    d[o + 9 | 0] = g;
    d[o + 10 | 0] = b;
    d[o + 11 | 0] = glow;
    d[o + 12 | 0] = p0;
    d[o + 13 | 0] = p1;
    d[o + 14 | 0] = p2;
    d[o + 15 | 0] = p3;
  };
  protoOf(Batch).zu = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3, $super) {
    scale = scale === VOID ? 1.0 : scale;
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    squash = squash === VOID ? 0.0 : squash;
    r = r === VOID ? 1.0 : r;
    g = g === VOID ? 1.0 : g;
    b = b === VOID ? 1.0 : b;
    glow = glow === VOID ? 0.0 : glow;
    p0 = p0 === VOID ? 0.0 : p0;
    p1 = p1 === VOID ? 0.0 : p1;
    p2 = p2 === VOID ? 0.0 : p2;
    p3 = p3 === VOID ? 0.0 : p3;
    var tmp;
    if ($super === VOID) {
      this.ov(x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
      tmp = Unit_instance;
    } else {
      tmp = $super.ov.call(this, x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
    }
    return tmp;
  };
  function Program(gpu, vs, fs) {
    this.aw_1 = gpu;
    this.bw_1 = this.aw_1.dw(vs, fs);
    this.cw_1 = HashMap_init_$Create$();
  }
  protoOf(Program).ew = function () {
    return this.aw_1.fw(this.bw_1);
  };
  protoOf(Program).or = function (n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.cw_1;
    var value = this_0.o1(n);
    var tmp;
    if (value == null) {
      var answer = this.aw_1.gw(this.bw_1, n);
      this_0.j3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  };
  function M4() {
  }
  protoOf(M4).hw = function (o, a, b) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var r = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            o[imul(c, 4) + r | 0] = a[r] * b[imul(c, 4)] + a[4 + r | 0] * b[imul(c, 4) + 1 | 0] + a[8 + r | 0] * b[imul(c, 4) + 2 | 0] + a[12 + r | 0] * b[imul(c, 4) + 3 | 0];
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable <= 3);
  };
  protoOf(M4).iw = function (o, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
    var fx = tx - ex;
    var fy = ty - ey;
    var fz = tz - ez;
    // Inline function 'kotlin.math.sqrt' call
    var x = fx * fx + fy * fy + fz * fz;
    var l = 1 / Math.sqrt(x);
    fx = fx * l;
    fy = fy * l;
    fz = fz * l;
    var sx = fy * uz - fz * uy;
    var sy = fz * ux - fx * uz;
    var sz = fx * uy - fy * ux;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = sx * sx + sy * sy + sz * sz;
    var k = 1 / Math.sqrt(x_0);
    sx = sx * k;
    sy = sy * k;
    sz = sz * k;
    var vx = sy * fz - sz * fy;
    var vy = sz * fx - sx * fz;
    var vz = sx * fy - sy * fx;
    o[0] = sx;
    o[1] = vx;
    o[2] = -fx;
    o[3] = 0.0;
    o[4] = sy;
    o[5] = vy;
    o[6] = -fy;
    o[7] = 0.0;
    o[8] = sz;
    o[9] = vz;
    o[10] = -fz;
    o[11] = 0.0;
    o[12] = -(sx * ex + sy * ey + sz * ez);
    o[13] = -(vx * ex + vy * ey + vz * ez);
    o[14] = fx * ex + fy * ey + fz * ez;
    o[15] = 1.0;
  };
  protoOf(M4).jw = function (o, fovDegrees, aspect, near, far) {
    fill_0(o, 0.0);
    // Inline function 'kotlin.math.tan' call
    var x = fovDegrees * 3.1415927 / 360;
    var f = 1 / Math.tan(x);
    o[0] = f / aspect;
    o[5] = f;
    o[10] = (far + near) / (near - far);
    o[11] = -1.0;
    o[14] = 2 * far * near / (near - far);
  };
  protoOf(M4).kw = function (o, l, r, b, t, near, far) {
    fill_0(o, 0.0);
    o[0] = 2 / (r - l);
    o[5] = 2 / (t - b);
    o[10] = -2 / (far - near);
    o[12] = -(r + l) / (r - l);
    o[13] = -(t + b) / (t - b);
    o[14] = -(far + near) / (far - near);
    o[15] = 1.0;
  };
  var M4_instance;
  function M4_getInstance() {
    return M4_instance;
  }
  function Blend_NONE_getInstance() {
    static_init_4();
    return Blend_NONE_instance;
  }
  function Blend_ALPHA_getInstance() {
    static_init_4();
    return Blend_ALPHA_instance;
  }
  function Blend_PREMULTIPLIED_getInstance() {
    static_init_4();
    return Blend_PREMULTIPLIED_instance;
  }
  function Cull_NONE_getInstance() {
    static_init_5();
    return Cull_NONE_instance;
  }
  function Cull_BACK_getInstance() {
    static_init_5();
    return Cull_BACK_instance;
  }
  function Cull_FRONT_getInstance() {
    static_init_5();
    return Cull_FRONT_instance;
  }
  function get_PROPS() {
    _init_properties_Ground_kt__c62hd3();
    return PROPS;
  }
  var PROPS;
  function get_FOOT() {
    _init_properties_Ground_kt__c62hd3();
    return FOOT;
  }
  var FOOT;
  function Prop(kind, x, y, z, yaw, scale, rgb, afloat) {
    this.lw_1 = kind;
    this.mw_1 = x;
    this.nw_1 = y;
    this.ow_1 = z;
    this.pw_1 = yaw;
    this.qw_1 = scale;
    this.rw_1 = rgb;
    this.sw_1 = afloat;
  }
  function Pool(x, z, r, rgb, a, y) {
    y = y === VOID ? 0.0 : y;
    this.tw_1 = x;
    this.uw_1 = z;
    this.vw_1 = r;
    this.ww_1 = rgb;
    this.xw_1 = a;
    this.yw_1 = y;
  }
  function put_1($this, v) {
    var tmp = $this.zw_1;
    var _unary__edvuaz = $this.ax_1;
    $this.ax_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = toByte(v);
  }
  function put_2($this, v) {
    var i = toRawBits(v);
    put_1($this, i);
    put_1($this, i >> 8);
    put_1($this, i >> 16);
    put_1($this, i >> 24);
  }
  function outline($this, x0, z0, x1, z1, r0) {
    var tmp0 = x1 - x0;
    // Inline function 'kotlin.math.min' call
    var b = z1 - z0;
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.min(tmp0, b) / 2;
    var r = Math.min(r0, b_0);
    if (r < 0.01) {
      // Inline function 'kotlin.floatArrayOf' call
      return new Float32Array([x0, z0, x1, z0, x1, z1, x0, z1]);
    }
    var k = r > 0.5 ? 8 : 5;
    var o = new Float32Array(imul(8, k + 1 | 0));
    var i = 0;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var cx;
        switch (q) {
          case 0:
          case 3:
            cx = x1 - r;
            break;
          default:
            cx = x0 + r;
            break;
        }
        var cz = q < 2 ? z1 - r : z0 + r;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= k)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a = (q + j / k) * 3.141592653589793 / 2;
            var _unary__edvuaz = i;
            i = _unary__edvuaz + 1 | 0;
            // Inline function 'kotlin.math.cos' call
            o[_unary__edvuaz] = cx + Math.cos(a) * r;
            var _unary__edvuaz_0 = i;
            i = _unary__edvuaz_0 + 1 | 0;
            // Inline function 'kotlin.math.sin' call
            o[_unary__edvuaz_0] = cz + Math.sin(a) * r;
          }
           while (!(j === k));
      }
       while (inductionVariable <= 3);
    return o;
  }
  function fan($this, p, y, c, ao, glow, wood, water) {
    ao = ao === VOID ? 255 : ao;
    glow = glow === VOID ? 0 : glow;
    wood = wood === VOID ? false : wood;
    water = water === VOID ? -1.0 : water;
    room($this);
    var cx = 0.0;
    var cz = 0.0;
    var k = p.length / 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < k)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        cx = cx + p[imul(2, i)];
        cz = cz + p[imul(2, i) + 1 | 0];
      }
       while (inductionVariable < k);
    var tmp0_x = cx / k;
    var tmp1_z = cz / k;
    var o = $this.fx(tmp0_x, y, tmp1_z, c, VOID, VOID, VOID, water, ao, VOID, glow, wood);
    var s = $this.bx_1;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < k)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp2_x = p[imul(2, i_0)];
        var tmp3_z = p[imul(2, i_0) + 1 | 0];
        $this.fx(tmp2_x, y, tmp3_z, c, VOID, VOID, VOID, water, ao, VOID, glow, wood);
      }
       while (inductionVariable_0 < k);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < k)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        $this.gx(o, s + ((i_1 + 1 | 0) % k | 0) | 0, s + i_1 | 0);
      }
       while (inductionVariable_1 < k);
  }
  function pack($this) {
    var all = new Int8Array((12 + $this.ax_1 | 0) + imul($this.dx_1, 2) | 0);
    var tmp0 = $this.zw_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = $this.ax_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, all, 12, 0, endIndex);
    var inductionVariable = 0;
    var last = $this.dx_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = $this.cx_1[i];
        all[(12 + $this.ax_1 | 0) + imul(2, i) | 0] = toByte(v);
        all[(13 + $this.ax_1 | 0) + imul(2, i) | 0] = toByte(v >> 8);
      }
       while (inductionVariable < last);
    return new Part(all, $this.bx_1, $this.dx_1);
  }
  function Part(data, n, m) {
    this.hx_1 = data;
    this.ix_1 = n;
    this.jx_1 = m;
  }
  function room($this) {
    if ($this.bx_1 > 60000) {
      $this.ex_1.n(pack($this));
      $this.ax_1 = 0;
      $this.bx_1 = 0;
      $this.dx_1 = 0;
    }
  }
  function Sketch() {
    this.zw_1 = new Int8Array(576000);
    this.ax_1 = 0;
    this.bx_1 = 0;
    this.cx_1 = new Int16Array(60000);
    this.dx_1 = 0;
    this.ex_1 = ArrayList_init_$Create$();
  }
  protoOf(Sketch).kx = function (x, y, z, c, nx, ny, nz, water, ao, gloss, glow, wood) {
    if (this.zw_1.length < (this.ax_1 + 24 | 0))
      this.zw_1 = copyOf_1(this.zw_1, imul(this.zw_1.length, 2));
    put_2(this, x);
    put_2(this, y);
    put_2(this, z);
    put_1(this, numberToInt(nx * 127));
    put_1(this, numberToInt(ny * 127));
    put_1(this, numberToInt(nz * 127));
    put_1(this, 0);
    put_1(this, c >> 16);
    put_1(this, c >> 8);
    put_1(this, c);
    put_1(this, water >= 0 ? -1 : 0);
    put_1(this, water >= 0 ? numberToInt(water * 255) : ao);
    put_1(this, wood ? 9 : 0);
    put_1(this, gloss);
    put_1(this, glow);
    var _unary__edvuaz = this.bx_1;
    this.bx_1 = _unary__edvuaz + 1 | 0;
    return _unary__edvuaz;
  };
  protoOf(Sketch).fx = function (x, y, z, c, nx, ny, nz, water, ao, gloss, glow, wood, $super) {
    nx = nx === VOID ? 0.0 : nx;
    ny = ny === VOID ? 1.0 : ny;
    nz = nz === VOID ? 0.0 : nz;
    water = water === VOID ? -1.0 : water;
    ao = ao === VOID ? 255 : ao;
    gloss = gloss === VOID ? 40 : gloss;
    glow = glow === VOID ? 0 : glow;
    wood = wood === VOID ? false : wood;
    return $super === VOID ? this.kx(x, y, z, c, nx, ny, nz, water, ao, gloss, glow, wood) : $super.kx.call(this, x, y, z, c, nx, ny, nz, water, ao, gloss, glow, wood);
  };
  protoOf(Sketch).gx = function (a, c, d) {
    if ((this.dx_1 + 3 | 0) > this.cx_1.length)
      this.cx_1 = copyOf_2(this.cx_1, imul(this.cx_1.length, 2));
    var tmp = this.cx_1;
    var _unary__edvuaz = this.dx_1;
    this.dx_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = toShort(a);
    var tmp_0 = this.cx_1;
    var _unary__edvuaz_0 = this.dx_1;
    this.dx_1 = _unary__edvuaz_0 + 1 | 0;
    tmp_0[_unary__edvuaz_0] = toShort(c);
    var tmp_1 = this.cx_1;
    var _unary__edvuaz_1 = this.dx_1;
    this.dx_1 = _unary__edvuaz_1 + 1 | 0;
    tmp_1[_unary__edvuaz_1] = toShort(d);
  };
  protoOf(Sketch).lx = function (x0, z0, x1, z1, c, r, water) {
    return fan(this, outline(this, x0, z0, x1, z1, r), 0.0, c, VOID, VOID, VOID, water);
  };
  protoOf(Sketch).mx = function (x0, z0, x1, z1, c, r, water, $super) {
    r = r === VOID ? 0.0 : r;
    water = water === VOID ? -1.0 : water;
    var tmp;
    if ($super === VOID) {
      this.lx(x0, z0, x1, z1, c, r, water);
      tmp = Unit_instance;
    } else {
      tmp = $super.lx.call(this, x0, z0, x1, z1, c, r, water);
    }
    return tmp;
  };
  protoOf(Sketch).nx = function (x, z, r, c, water) {
    var tmp = 0;
    var tmp_0 = new Float32Array(56);
    while (tmp < 56) {
      var tmp_1 = tmp;
      var a = imul(tmp_1 / 2 | 0, 2) * 3.141592653589793 / 28;
      var tmp_2;
      if ((tmp_1 % 2 | 0) === 0) {
        // Inline function 'kotlin.math.cos' call
        tmp_2 = x + Math.cos(a) * r;
      } else {
        // Inline function 'kotlin.math.sin' call
        tmp_2 = z + Math.sin(a) * r;
      }
      tmp_0[tmp_1] = tmp_2;
      tmp = tmp + 1 | 0;
    }
    fan(this, tmp_0, 0.0, c, VOID, VOID, VOID, water);
  };
  protoOf(Sketch).ox = function (x, z, r, c, water, $super) {
    water = water === VOID ? -1.0 : water;
    var tmp;
    if ($super === VOID) {
      this.nx(x, z, r, c, water);
      tmp = Unit_instance;
    } else {
      tmp = $super.nx.call(this, x, z, r, c, water);
    }
    return tmp;
  };
  protoOf(Sketch).px = function (z, swing, shift, c, water, up) {
    room(this);
    var s = this.bx_1;
    var far = up ? -100.0 : 100.0;
    var inductionVariable = 0;
    if (inductionVariable <= 120)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = -90.0 + i * 1.5;
        // Inline function 'kotlin.math.sin' call
        var x_0 = x * 0.31 + shift;
        var tmp = Math.sin(x_0);
        // Inline function 'kotlin.math.sin' call
        var x_1 = x * 0.83 + 2 * shift;
        var tmp$ret$1 = Math.sin(x_1);
        this.fx(x, 0.0, z + swing * (tmp + 0.45 * tmp$ret$1), c, VOID, VOID, VOID, water);
        this.fx(x, 0.0, far, c, VOID, VOID, VOID, water);
      }
       while (inductionVariable <= 120);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 120)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var u = s + imul(2, i_0) | 0;
        this.gx(u, u + 1 | 0, u + 2 | 0);
        this.gx(u + 1 | 0, u + 3 | 0, u + 2 | 0);
      }
       while (inductionVariable_0 < 120);
  };
  protoOf(Sketch).qx = function (z, swing, shift, c, water, up, $super) {
    water = water === VOID ? -1.0 : water;
    up = up === VOID ? false : up;
    var tmp;
    if ($super === VOID) {
      this.px(z, swing, shift, c, water, up);
      tmp = Unit_instance;
    } else {
      tmp = $super.px.call(this, z, swing, shift, c, water, up);
    }
    return tmp;
  };
  protoOf(Sketch).rx = function (p, half, c, closed) {
    room(this);
    var k = p.length / 3 | 0;
    var s = this.bx_1;
    var inductionVariable = 0;
    if (inductionVariable < k)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        if (closed) {
          tmp = ((i + k | 0) - 1 | 0) % k | 0;
        } else {
          // Inline function 'kotlin.math.max' call
          var b = i - 1 | 0;
          tmp = Math.max(0, b);
        }
        var a = tmp;
        var tmp_0;
        if (closed) {
          tmp_0 = (i + 1 | 0) % k | 0;
        } else {
          var tmp0 = k - 1 | 0;
          // Inline function 'kotlin.math.min' call
          var b_0 = i + 1 | 0;
          tmp_0 = Math.min(tmp0, b_0);
        }
        var d = tmp_0;
        var dx = p[imul(3, d)] - p[imul(3, a)];
        var dz = p[imul(3, d) + 1 | 0] - p[imul(3, a) + 1 | 0];
        var tmp0_0 = dx;
        // Inline function 'kotlin.math.hypot' call
        var y = dz;
        // Inline function 'kotlin.math.max' call
        var a_0 = hypot(tmp0_0, y);
        var l = Math.max(a_0, 1.0E-5);
        dx = dx / l;
        dz = dz / l;
        this.fx(p[imul(3, i)] - dz * half, 0.0, p[imul(3, i) + 1 | 0] + dx * half, c);
        this.fx(p[imul(3, i)] + dz * half, 0.0, p[imul(3, i) + 1 | 0] - dx * half, c);
      }
       while (inductionVariable < k);
    var inductionVariable_0 = 0;
    var last = k - 1 | 0;
    if (inductionVariable_0 < last)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var u = s + imul(2, i_0) | 0;
        this.gx(u, u + 1 | 0, u + 2 | 0);
        this.gx(u + 1 | 0, u + 3 | 0, u + 2 | 0);
      }
       while (inductionVariable_0 < last);
  };
  protoOf(Sketch).sx = function (x0, z0, x1, z1, w, c, on, off) {
    room(this);
    var tmp0 = x1 - x0;
    // Inline function 'kotlin.math.hypot' call
    var y = z1 - z0;
    var l = hypot(tmp0, y);
    var dx = (x1 - x0) / l;
    var dz = (z1 - z0) / l;
    var s = 0.0;
    while (s < l) {
      // Inline function 'kotlin.math.min' call
      var b = s + on;
      var e = Math.min(l, b);
      var i = this.bx_1;
      var inductionVariable = 0;
      if (inductionVariable <= 3)
        do {
          var q = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var t = q < 2 ? s : e;
          var h = (q % 2 | 0) === 0 ? -w / 2 : w / 2;
          this.fx(x0 + dx * t - dz * h, 0.0, z0 + dz * t + dx * h, c);
        }
         while (inductionVariable <= 3);
      this.gx(i, i + 1 | 0, i + 2 | 0);
      this.gx(i + 1 | 0, i + 3 | 0, i + 2 | 0);
      s = s + (on + off);
    }
  };
  protoOf(Sketch).tx = function (x0, z0, x1, z1, h, c, r, base, glow, wood) {
    room(this);
    var a = outline(this, x0, z0, x1, z1, r);
    // Inline function 'kotlin.math.min' call
    var b = h * 0.4;
    var e = Math.min(0.07, b);
    var tmp = x0 + e;
    var tmp_0 = z0 + e;
    var tmp_1 = x1 - e;
    var tmp_2 = z1 - e;
    // Inline function 'kotlin.math.max' call
    var b_0 = r - e;
    var tmp$ret$1 = Math.max(0.02, b_0);
    var t = outline(this, tmp, tmp_0, tmp_1, tmp_2, tmp$ret$1);
    var k = a.length / 2 | 0;
    if (t.length === a.length) {
      fan(this, t, base + h, c, VOID, glow, wood);
    } else {
      fan(this, a, base + h, c, VOID, glow, wood);
    }
    var s = this.bx_1;
    var inductionVariable = 0;
    if (inductionVariable < k)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = ((i + k | 0) - 1 | 0) % k | 0;
        var q = (i + 1 | 0) % k | 0;
        var nx = a[imul(2, q) + 1 | 0] - a[imul(2, p) + 1 | 0];
        var nz = -(a[imul(2, q)] - a[imul(2, p)]);
        var tmp0 = nx;
        // Inline function 'kotlin.math.hypot' call
        var y = nz;
        // Inline function 'kotlin.math.max' call
        var a_0 = hypot(tmp0, y);
        var l = Math.max(a_0, 1.0E-5);
        nx = nx / l;
        nz = nz / l;
        this.fx(a[imul(2, i)], base, a[imul(2, i) + 1 | 0], c, nx, 0.0, nz, VOID, 120, VOID, glow);
        this.fx(a[imul(2, i)], base + h - e, a[imul(2, i) + 1 | 0], c, nx, 0.1, nz, VOID, VOID, VOID, glow);
        this.fx(t.length === a.length ? t[imul(2, i)] : a[imul(2, i)], base + h, t.length === a.length ? t[imul(2, i) + 1 | 0] : a[imul(2, i) + 1 | 0], c, nx * 0.4, 0.9, nz * 0.4, VOID, VOID, VOID, glow);
      }
       while (inductionVariable < k);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < k)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var u = s + imul(3, i_0) | 0;
        var v = s + imul(3, (i_0 + 1 | 0) % k | 0) | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 1)
          do {
            var q_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            this.gx(u + q_0 | 0, (u + q_0 | 0) + 1 | 0, v + q_0 | 0);
            this.gx(v + q_0 | 0, (u + q_0 | 0) + 1 | 0, (v + q_0 | 0) + 1 | 0);
          }
           while (inductionVariable_1 <= 1);
      }
       while (inductionVariable_0 < k);
  };
  protoOf(Sketch).ux = function (x0, z0, x1, z1, h, c, r, base, glow, wood, $super) {
    r = r === VOID ? 0.15 : r;
    base = base === VOID ? 0.0 : base;
    glow = glow === VOID ? 0 : glow;
    wood = wood === VOID ? false : wood;
    var tmp;
    if ($super === VOID) {
      this.tx(x0, z0, x1, z1, h, c, r, base, glow, wood);
      tmp = Unit_instance;
    } else {
      tmp = $super.tx.call(this, x0, z0, x1, z1, h, c, r, base, glow, wood);
    }
    return tmp;
  };
  protoOf(Sketch).vx = function (gpu) {
    // Inline function 'kotlin.check' call
    if (!(this.ex_1.q() && this.bx_1 < 65536)) {
      var message = 'ground ' + this.bx_1;
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.let' call
    var it = pack(this);
    return new Shape(gpu, it.hx_1, it.ix_1, it.jx_1);
  };
  protoOf(Sketch).wx = function (gpu) {
    if (this.dx_1 > 0) {
      this.ex_1.n(pack(this));
    }
    this.ax_1 = 0;
    this.bx_1 = 0;
    this.dx_1 = 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ex_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = new Shape(gpu, item.hx_1, item.ix_1, item.jx_1);
      destination.n(tmp$ret$2);
    }
    return destination;
  };
  function put_3($this, kind, x, z, yaw, scale, rgb, y) {
    yaw = yaw === VOID ? 0.0 : yaw;
    scale = scale === VOID ? 1.0 : scale;
    rgb = rgb === VOID ? -1 : rgb;
    y = y === VOID ? 0.0 : y;
    $this.ay_1.n(new Prop(kind, x, y, z, yaw, scale, rgb >= 0 ? rgb : $this.ey_1[(numberToInt(x * 7 + z * 13) & 1023) % $this.ey_1.length | 0], kind === 22 || kind === 34));
    if (kind === 2 && $this.dy_1 === 4) {
      $this.by_1.n(new Pool(x, z + 0.2, 3.1 * scale, 16767370, 0.5, y));
    }
    if (kind === 24) {
      $this.by_1.n(new Pool(x, z, 4.6 * scale, 16752714, 0.62));
    }
    if (kind === 25 && $this.dy_1 === 4) {
      $this.by_1.n(new Pool(x, z, 1.3 * scale, 8189408, 0.45));
    }
  }
  function wood($this, x, z, yaw, s, i) {
    // Inline function 'kotlin.mod' call
    var other = $this.ey_1.length;
    var r = i % other | 0;
    var tmp$ret$0 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
    var c = $this.ey_1[tmp$ret$0];
    switch ($this.dy_1) {
      case 0:
        // Inline function 'kotlin.mod' call

        var r_0 = i % 7 | 0;
        switch (r_0 + (7 & ((r_0 ^ 7) & (r_0 | (-r_0 | 0))) >> 31) | 0) {
          case 3:
            put_3($this, 0, x, z, yaw, s, 16754374);
            break;
          case 1:
          case 5:
            put_3($this, 7, x, z, yaw, s * 0.95, 5091180);
            break;
          default:
            put_3($this, 0, x, z, yaw, s, c);
            break;
        }

        break;
      case 1:
        put_3($this, 10, x, z, yaw, s * 1.05, c);
        break;
      case 2:
        // Inline function 'kotlin.mod' call

        var r_1 = i % 6 | 0;
        if ((r_1 + (6 & ((r_1 ^ 6) & (r_1 | (-r_1 | 0))) >> 31) | 0) === 4) {
          put_3($this, 7, x, z, yaw, s, 8297042);
        } else {
          put_3($this, 0, x, z, yaw, s, c);
        }

        break;
      case 3:
        put_3($this, 8, x, z, yaw, s, c);
        break;
      default:
        // Inline function 'kotlin.mod' call

        var r_2 = i % 3 | 0;
        if ((r_2 + (3 & ((r_2 ^ 3) & (r_2 | (-r_2 | 0))) >> 31) | 0) === 0) {
          put_3($this, 0, x, z, yaw, s, c);
        } else {
          put_3($this, 7, x, z, yaw, s * 1.05, c);
        }

        break;
    }
  }
  function shrub($this, x, z, yaw, s, i) {
    var tmp = $this.dy_1 === 3 ? 11 : 1;
    var tmp0 = imul(i, 3) + 1 | 0;
    // Inline function 'kotlin.mod' call
    var other = $this.ey_1.length;
    var r = tmp0 % other | 0;
    var tmp$ret$0 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
    return put_3($this, tmp, x, z, yaw, s, $this.ey_1[tmp$ret$0]);
  }
  function bed($this, x, z, r) {
    var g = $this.yx_1;
    g.ox(x, z, r + 0.16, shade($this, $this.xx_1.ly_1, 1.02));
    g.ox(x, z, r, shade($this, $this.xx_1.ky_1, 0.72));
    var n = numberToInt(r * r * 13);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = (i + 0.5) / n;
        var a = i * 2.39996;
        var tmp = r - 0.2;
        // Inline function 'kotlin.math.sqrt' call
        var q = tmp * Math.sqrt(t);
        var c = t < 0.22 ? 16767293 : t < 0.55 ? 16740252 : (i % 2 | 0) === 0 ? 16777215 : 16757710;
        // Inline function 'kotlin.math.cos' call
        var px = x + Math.cos(a) * q;
        // Inline function 'kotlin.math.sin' call
        var pz = z + Math.sin(a) * q;
        g.mx(px - 0.15, pz - 0.15, px + 0.15, pz + 0.15, c, 0.15);
        g.mx(px - 0.05, pz - 0.05, px + 0.05, pz + 0.05, t < 0.22 ? 15764004 : 16763187, 0.05);
      }
       while (inductionVariable < n);
  }
  function garden($this, z) {
    var g = $this.yx_1;
    var pi = 3.141592653589793;
    switch ($this.dy_1) {
      case 0:
        var inductionVariable = -14;
        if (inductionVariable <= 14)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if ((i % 2 | 0) === 0) {
              g.mx(i * 1.8, z, i * 1.8 + 1.8, z + 26.0, shade($this, $this.xx_1.ky_1, 1.035));
            }
          }
           while (inductionVariable <= 14);
        var way = new Float32Array(123);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 40)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = -40.0 + i_0 * 2.0;
            way[imul(3, i_0)] = x;
            var tmp = imul(3, i_0) + 1 | 0;
            var tmp_0 = z + 5.6;
            // Inline function 'kotlin.math.sin' call
            var x_0 = x * 0.22;
            way[tmp] = tmp_0 + Math.sin(x_0) * 0.8;
            way[imul(3, i_0) + 2 | 0] = x;
          }
           while (inductionVariable_0 <= 40);
        g.rx(way, 0.98, $this.xx_1.my_1, false);
        g.rx(way, 0.84, $this.xx_1.ly_1, false);
        g.ox(0.0, z + 2.5, 2.35, $this.xx_1.my_1);
        g.ox(0.0, z + 2.5, 2.2, $this.xx_1.ly_1);
        g.mx(-0.8, z + 4.0, 0.8, z + 5.6, $this.xx_1.ly_1);
        put_3($this, 13, 0.0, z + 2.4, 0.0, 0.95);
        bed($this, -6.6, z + 1.75, 1.15);
        bed($this, 6.6, z + 1.75, 1.15);
        put_3($this, 5, -3.5, z + 1.7, pi - 0.5, 0.85);
        put_3($this, 5, 3.5, z + 1.7, pi + 0.5, 0.85);
        wood($this, -9.3, z + 2.3, 1.0, 0.98, 3);
        wood($this, 9.4, z + 2.4, 2.0, 1.0, 0);
        wood($this, -11.6, z + 1.4, 0.0, 1.05, 2);
        wood($this, 11.7, z + 1.5, 3.0, 1.05, 3);
        shrub($this, -4.9, z + 3.3, 0.0, 0.8, 1);
        shrub($this, 4.8, z + 3.4, 2.0, 0.85, 2);
        shrub($this, -8.0, z + 3.6, 1.0, 0.7, 0);
        shrub($this, 8.0, z + 3.7, 4.0, 0.7, 3);
        put_3($this, 20, -5.0, z + 8.4, 0.4, 1.0);
        wood($this, -8.6, z + 8.6, 2.0, 1.1, 4);
        wood($this, 5.8, z + 8.2, 1.0, 1.05, 3);
        wood($this, 9.6, z + 8.8, 4.0, 1.15, 1);
        put_3($this, 5, 1.4, z + 7.4, 0.0, 0.9);
        bed($this, 2.4, z + 9.6, 1.2);
        break;
      case 1:
        put_3($this, 12, -7.4, z + 1.75, 0.3, 0.95, 15881835);
        put_3($this, 12, -3.6, z + 2.1, -0.2, 0.92, 16762394);
        put_3($this, 12, 4.4, z + 1.9, 0.5, 0.95, 3054591);
        put_3($this, 12, 8.1, z + 2.2, -0.3, 0.92, 16741564);
        put_3($this, 18, 0.5, z + 1.7, 0.5, 0.8);
        put_3($this, 19, 2.1, z + 2.4, 0.4, 0.72);
        wood($this, -10.9, z + 1.6, 0.5, 1.05, 0);
        wood($this, 10.9, z + 1.5, 2.6, 1.08, 1);
        wood($this, -12.6, z + 2.8, 3.6, 1.0, 2);
        put_3($this, 16, -10.2, z + 3.3, 1.0, 0.8, 14207416);
        put_3($this, 16, -5.6, z + 1.0, 2.0, 0.5, 14931135);
        put_3($this, 16, 6.4, z + 0.8, 4.0, 0.45, 14931135);
        wood($this, -8.8, z + 7.4, 1.0, 1.1, 1);
        wood($this, 8.4, z + 7.8, 3.0, 1.1, 0);
        put_3($this, 12, -3.2, z + 6.6, 0.2, 1.0, 3054591);
        put_3($this, 12, 2.6, z + 7.4, -0.4, 1.0, 15881835);
        put_3($this, 28, 5.4, z + 5.6, 0.3, 0.9);
        put_3($this, 27, 6.4, z + 5.4, 0.0, 0.9);
        break;
      case 2:
        var way_0 = new Float32Array(123);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 40)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var x_1 = -40.0 + i_1 * 2.0;
            way_0[imul(3, i_1)] = x_1;
            var tmp_1 = imul(3, i_1) + 1 | 0;
            var tmp_2 = z + 5.8;
            // Inline function 'kotlin.math.sin' call
            var x_2 = x_1 * 0.2 + 1.0;
            way_0[tmp_1] = tmp_2 + Math.sin(x_2) * 0.7;
            way_0[imul(3, i_1) + 2 | 0] = x_1;
          }
           while (inductionVariable_1 <= 40);
        g.rx(way_0, 0.98, $this.xx_1.my_1, false);
        g.rx(way_0, 0.84, $this.xx_1.ly_1, false);
        wood($this, -10.9, z + 1.5, 1.0, 1.05, 0);
        wood($this, -7.4, z + 2.4, 2.0, 0.98, 2);
        wood($this, 7.0, z + 2.3, 0.0, 1.0, 1);
        wood($this, 10.8, z + 1.6, 3.0, 1.05, 3);
        put_3($this, 17, -9.2, z + 1.8, 0.0, 0.85);
        put_3($this, 17, 4.7, z + 1.6, 1.0, 0.9);
        put_3($this, 17, 8.9, z + 2.6, 2.0, 0.8);
        put_3($this, 21, -4.1, z + 1.7, 0.4, 0.95);
        put_3($this, 21, -3.0, z + 2.3, 1.9, 0.9);
        put_3($this, 15, 0.0, z + 1.6, 0.0, 1.0);
        put_3($this, 15, 0.9, z + 2.1, 1.0, 0.78);
        put_3($this, 15, -0.8, z + 2.2, 2.0, 0.66);
        put_3($this, 15, -2.0, z + 1.4, 3.0, 0.6);
        put_3($this, 25, 3.2, z + 1.2, 0.0, 0.7, 15229244);
        var inductionVariable_2 = -5;
        if (inductionVariable_2 <= 5)
          do {
            var i_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            put_3($this, 26, i_2 * 2.02, z + 4.1, 0.0, 1.0);
          }
           while (inductionVariable_2 <= 5);
        wood($this, -9.0, z + 8.2, 2.0, 1.1, 3);
        wood($this, -3.6, z + 8.8, 1.0, 1.1, 0);
        wood($this, 4.0, z + 8.4, 5.0, 1.1, 4);
        wood($this, 9.2, z + 8.8, 4.0, 1.1, 2);
        put_3($this, 5, 0.4, z + 7.6, 0.0, 1.0);
        break;
      case 3:
        g.ox(-6.2, z + 6.8, 3.0, 16777215);
        g.ox(-6.2, z + 6.8, 2.75, 11131125);
        g.ox(-6.8, z + 6.3, 1.8, 12379386);
        var inductionVariable_3 = 0;
        if (inductionVariable_3 <= 3)
          do {
            var i_3 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            g.sx(-8.0 + i_3 * 0.9, z + 6.0 + i_3 * 0.3, -7.2 + i_3 * 0.9, z + 5.4 + i_3 * 0.3, 0.06, 16777215, 2.0, 1.0);
          }
           while (inductionVariable_3 <= 3);
        put_3($this, 9, 0.0, z + 2.4, 0.4, 1.12, 4103804);
        put_3($this, 14, -3.3, z + 1.9, 0.35, 0.85, 15881835);
        put_3($this, 14, 3.4, z + 2.1, -0.35, 0.78, 3054591);
        wood($this, -10.8, z + 1.7, 1.0, 1.05, 0);
        wood($this, -7.6, z + 2.6, 2.0, 0.95, 1);
        wood($this, 7.5, z + 2.5, 0.0, 0.98, 2);
        wood($this, 10.9, z + 1.7, 3.0, 1.05, 0);
        shrub($this, -5.5, z + 1.5, 0.0, 0.75, 0);
        shrub($this, 5.6, z + 1.6, 1.0, 0.8, 1);
        shrub($this, -9.3, z + 1.3, 2.0, 0.6, 2);
        shrub($this, 9.2, z + 1.2, 3.0, 0.62, 0);
        put_3($this, 2, -1.9, z + 3.7, 0.0, 0.85);
        put_3($this, 2, 1.9, z + 3.7, 0.0, 0.85);
        wood($this, 4.4, z + 7.6, 2.0, 1.1, 1);
        wood($this, 9.0, z + 8.0, 2.0, 1.15, 2);
        wood($this, -10.6, z + 8.0, 2.0, 1.15, 0);
        break;
      default:
        g.ox(0.0, z + 2.4, 1.7, shade($this, $this.xx_1.ky_1, 0.84));
        put_3($this, 24, 0.0, z + 2.3, 0.0, 0.9);
        put_3($this, 23, -3.7, z + 2.4, 0.55, 0.95, 5017087);
        put_3($this, 23, 3.8, z + 2.5, -0.55, 0.95, 16747068);
        wood($this, -10.8, z + 1.7, 1.0, 1.1, 1);
        wood($this, -7.6, z + 2.6, 2.0, 1.0, 2);
        wood($this, 7.7, z + 2.5, 0.0, 1.02, 1);
        wood($this, 10.9, z + 1.7, 3.0, 1.1, 3);
        put_3($this, 25, -6.0, z + 1.4, 0.0, 0.9, 10185727);
        put_3($this, 25, 6.1, z + 1.5, 1.0, 0.9, 16740272);
        put_3($this, 25, 9.3, z + 3.1, 2.0, 0.8, 3528388);
        put_3($this, 25, -9.2, z + 3.0, 2.0, 0.85, 3528388);
        shrub($this, -1.9, z + 3.6, 0.0, 0.7, 0);
        shrub($this, 2.0, z + 3.7, 1.0, 0.7, 2);
        wood($this, -4.4, z + 7.8, 2.0, 1.15, 0);
        wood($this, 4.6, z + 8.0, 2.0, 1.15, 4);
        wood($this, -10.0, z + 8.4, 1.0, 1.15, 1);
        wood($this, 9.8, z + 8.2, 1.0, 1.15, 2);
        break;
    }
  }
  function build_0($this, play) {
    if (play instanceof KnotPlay)
      if (play.pm()) {
        bay($this, play);
      } else {
        dock($this, play);
      }
     else {
      if (play instanceof CargoPlay) {
        pier($this, play);
      } else {
        if (play instanceof Studio) {
          var b = play.dz_1;
          if (!(b == null)) {
            build_0($this, b);
          } else {
            $this.yx_1.mx(-90.0, -80.0, 90.0, 90.0, play.ez_1);
          }
        }
      }
    }
  }
  function water($this, f, quay) {
    var g = $this.yx_1;
    g.mx(-90.0, -100.0, 90.0, 90.0, $this.fy_1, VOID, 1.0);
    var lit = shade($this, $this.fy_1, 1.08);
    var inductionVariable = 0;
    if (inductionVariable <= 11)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = -30.0 + i * 5.6 + (imul(i, 37) % 5 | 0);
        var z = quay + 3.0 + (imul(i, 53) % 31 | 0);
        g.nx(x, z, 1.6 + (i % 3 | 0) * 0.9, lit, 1.0);
        g.nx(x + 1.4, z + 0.5, 1.1 + (i % 2 | 0) * 0.6, lit, 1.0);
      }
       while (inductionVariable <= 11);
  }
  function town($this, z) {
    var g = $this.yx_1;
    var l = $this.xx_1;
    var s = $this.zx_1;
    g.mx(-90.0, -100.0, 90.0, z + 0.55, shade($this, $this.fy_1, 0.86), VOID, 0.5);
    s.ux(-60.0, z - 34.0, 60.0, z, 0.62, shade($this, l.my_1, 0.97), 0.1);
    s.ux(-60.1, z - 0.5, 60.1, z + 0.12, 0.2, l.ly_1, 0.1, 0.5);
    var inductionVariable = -14;
    if (inductionVariable <= 14)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        s.ux(i * 2.1 - 0.03, z - 0.02, i * 2.1 + 0.03, z + 0.14, 0.5, shade($this, l.my_1, 0.8), 0.01);
        if ((i % 3 | 0) === 0) {
          put_3($this, 30, i * 2.1, z + 0.5, 0.0, 0.8, VOID, 0.1);
        }
      }
       while (inductionVariable <= 14);
    var top = 0.62;
    s.ux(-60.0, z - 34.0, 60.0, z - 7.6, 0.12, l.ky_1, 0.1, top);
    $this.gy_1 = top;
    station($this, -8.6, 8.6, z - 2.3);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable_0 = 0;
    var last = indexedObject.length;
    while (inductionVariable_0 < last) {
      var q = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      station($this, q * 20.5 - 7.4, q * 20.5 + 7.4, z - 3.2);
      put_3($this, 2, q * 10.7, z - 1.2, 0.0, 1.0, VOID, top);
      wood($this, q * 11.4, z - 4.4, q * 1.0, 0.95, 2 + q | 0);
      put_3($this, 27, q * 4.6, z - 1.25, 0.0, 0.85, VOID, top);
      put_3($this, 28, q * 5.6, z - 1.35, 0.3 * q, 0.85, VOID, top);
      put_3($this, 6, q * 2.0, z - 1.5, 0.0, 0.85, VOID, top);
    }
    put_3($this, 32, 3.4, z - 0.35, 0.6, 0.9, VOID, top + 0.1);
    put_3($this, 32, -7.3, z - 0.3, -1.0, 0.85, VOID, top + 0.1);
    var tmp = top + 0.12;
    lift($this, tmp, Set3$town$lambda($this, z));
    $this.gy_1 = 0.0;
  }
  function lift($this, y, what) {
    var n = $this.ay_1.i();
    what();
    var inductionVariable = n;
    var last = $this.ay_1.i();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = $this.ay_1.p(i);
        $this.ay_1.e2(i, new Prop(p.lw_1, p.mw_1, y, p.ow_1, p.pw_1, p.qw_1, p.rw_1, p.sw_1));
      }
       while (inductionVariable < last);
  }
  function land($this, z) {
    var g = $this.yx_1;
    var l = $this.xx_1;
    var foam = $this.dy_1 === 4 ? 10274034 : 16777215;
    var wet = shade($this, $this.hy_1, 0.88);
    g.qx(z - 1.1, 0.3, 0.6, shade($this, $this.fy_1, 1.14), 1.0);
    g.qx(z - 0.45, 0.28, 0.9, foam);
    g.qx(z - 0.3, 0.28, 0.9, shade($this, $this.fy_1, 1.3), 0.8);
    g.qx(z + 0.1, 0.24, 1.4, foam);
    g.qx(z + 0.24, 0.24, 1.4, wet);
    g.qx(z + 0.75, 0.22, 1.9, $this.hy_1);
    if (!($this.dy_1 === 1)) {
      g.qx(z + 1.5, 0.3, 2.4, shade($this, l.ky_1, 0.9));
      g.qx(z + 1.68, 0.3, 2.4, l.ky_1);
    }
    meadow($this, -24.0, z + 2.0, 24.0, z + 18.0, 13, 120);
    garden($this, z + 1.55);
    grove($this, -46.0, z + 3.0, -14.0, z + 30.0, 3);
    grove($this, 14.0, z + 3.0, 46.0, z + 30.0, 4);
    grove($this, -13.0, z + 13.0, 13.0, z + 24.0, 5);
    $this.cy_1 = -1.0E9;
  }
  function sides($this, x, z0, z1) {
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var q = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var r = new SplittableRandom(q < 0 ? new Long(5, 0) : new Long(8, 0));
      var z = z0 + 1.5;
      var i = q < 0 ? 0 : 1;
      while (z < z1 - 1.0) {
        var a = q * (x + 1.9 + r.iz() * 1.1);
        switch (i % 4 | 0) {
          case 0:
            isle($this, a + q * 1.2, z, 1.7);
            wood($this, a + q * 1.3, z - 0.2, i * 1.0, 0.85, i + 1 | 0);
            shrub($this, a + q * 0.3, z + 0.7, i * 1.0, 0.6, i);
            break;
          case 1:
            put_3($this, 34, a - q * 0.7, z, 0.0, 0.9, 15881835);
            $this.yx_1.nx(a - q * 0.7, z, 0.48, shade($this, $this.fy_1, 1.3), 0.4);
            break;
          case 2:
            $this.yx_1.nx(a, z, 1.15, shade($this, $this.fy_1, 1.25), 0.7);
            put_3($this, 16, a, z, i * 1.0, 0.95, $this.iy_1);
            put_3($this, 16, a + q * 0.7, z + 0.5, 2.0, 0.6, $this.iy_1);
            put_3($this, 32, a, z - 0.02, (-q | 0) * 1.0, 0.85, VOID, 0.62);
            break;
          default:
            put_3($this, 22, a + q * 0.8, z, q * 0.5 + 1.5, 0.95, q < 0 ? 15881835 : 16762394);
            break;
        }
        z = z + (3.1 + r.iz() * 0.9);
        i = i + 1 | 0;
      }
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 5)
        do {
          var k = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var a_0 = q * (x + 7.0 + r.iz() * 14.0);
          var b = z0 + 2.0 + r.iz() * (z1 - z0);
          if ((k % 2 | 0) === 0) {
            isle($this, a_0, b, 2.4);
            wood($this, a_0 - 0.5, b, k * 1.0, 1.05, k);
            wood($this, a_0 + 0.9, b + 0.5, k * 2.0, 0.9, k + 1 | 0);
            shrub($this, a_0 + 0.2, b + 1.1, 0.0, 0.7, k);
          } else {
            put_3($this, 16, a_0, b, k * 1.0, 1.3, $this.iy_1);
          }
        }
         while (inductionVariable_0 <= 5);
    }
    isle($this, -x - 8.4, z0 + 3.4, 3.0);
    put_3($this, 31, -x - 8.4, z0 + 3.0, 0.0, 1.0);
    isle($this, x + 9.0, z1 - 5.0, 3.0);
    put_3($this, 31, x + 9.0, z1 - 5.4, 0.0, 0.95);
    if ($this.dy_1 === 4) {
      $this.by_1.n(new Pool(-x - 8.4, z0 + 4.4, 5.0, 16771488, 0.5));
      $this.by_1.n(new Pool(x + 9.0, z1 - 4.0, 5.0, 16771488, 0.5));
    }
  }
  function isle($this, x, z, r) {
    var g = $this.yx_1;
    g.nx(x, z, r + 0.75, shade($this, $this.fy_1, 1.16), 1.0);
    g.ox(x, z, r + 0.3, $this.dy_1 === 4 ? 10274034 : 16777215);
    g.ox(x, z, r + 0.16, $this.hy_1);
    g.ox(x, z - 0.05, r * 0.72, $this.dy_1 === 1 ? shade($this, $this.xx_1.ky_1, 0.97) : $this.xx_1.ky_1);
  }
  function planks($this, x, z, r) {
    var s = $this.zx_1;
    var rim = shade($this, $this.jy_1, 0.7);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var pass = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = pass === 0 ? r : r - 0.13;
        var h = pass === 0 ? 0.3 : 0.05;
        var y = pass === 0 ? 0.5 - 0.34 : 0.5 - 0.05;
        var c = pass === 0 ? rim : $this.jy_1;
        var inductionVariable_0 = 0;
        var last = x.length - 1 | 0;
        if (inductionVariable_0 <= last)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            s.ux(x[i] - e, z[i] - e, x[i] + e, z[i] + e, h, c, 0.42, y, VOID, pass === 1);
            var inductionVariable_1 = 0;
            if (inductionVariable_1 < i)
              $l$loop: do {
                var j = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var dx = x[j] - x[i];
                var dz = z[j] - z[i];
                // Inline function 'kotlin.math.hypot' call
                var d = hypot(dx, dz);
                if (d > 1.5 * 1.5 || d < 0.1)
                  continue $l$loop;
                var tmp;
                // Inline function 'kotlin.math.abs' call
                if (Math.abs(dx) < 0.2) {
                  tmp = true;
                } else {
                  // Inline function 'kotlin.math.abs' call
                  tmp = Math.abs(dz) < 0.2;
                }
                if (tmp) {
                  var tmp0 = x[i];
                  // Inline function 'kotlin.math.min' call
                  var b = x[j];
                  var tmp_0 = Math.min(tmp0, b) - e;
                  var tmp0_0 = z[i];
                  // Inline function 'kotlin.math.min' call
                  var b_0 = z[j];
                  var tmp_1 = Math.min(tmp0_0, b_0) - e;
                  var tmp0_1 = x[i];
                  // Inline function 'kotlin.math.max' call
                  var b_1 = x[j];
                  var tmp_2 = Math.max(tmp0_1, b_1) + e;
                  var tmp0_2 = z[i];
                  // Inline function 'kotlin.math.max' call
                  var b_2 = z[j];
                  var tmp$ret$6 = Math.max(tmp0_2, b_2);
                  s.ux(tmp_0, tmp_1, tmp_2, tmp$ret$6 + e, h, c, 0.42, y, VOID, pass === 1);
                } else {
                  var u = (x[i] + x[j]) / 2;
                  var v = (z[i] + z[j]) / 2;
                  var k = e * 0.82;
                  s.ux(u - k, v - k, u + k, v + k, h, c, 0.2, y, VOID, pass === 1);
                }
              }
               while (inductionVariable_1 < i);
          }
           while (inductionVariable_0 <= last);
      }
       while (inductionVariable <= 1);
  }
  function roped($this, x, z, a, b, r) {
    var tmp0 = get_indices_0(x);
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_2;
      }
      var inductionVariable = tmp0.t_1;
      var last = tmp0.u_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var i = element;
          var tmp0_0 = until(0, i);
          var tmp$ret$2;
          $l$block_1: {
            // Inline function 'kotlin.collections.any' call
            var tmp_0;
            if (isInterface(tmp0_0, Collection)) {
              tmp_0 = tmp0_0.q();
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$2 = false;
              break $l$block_1;
            }
            var inductionVariable_0 = tmp0_0.t_1;
            var last_0 = tmp0_0.u_1;
            if (inductionVariable_0 <= last_0)
              do {
                var element_0 = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var j = element_0;
                var dx = x[j] - x[i];
                var dz = z[j] - z[i];
                var t = coerceIn_0(((a - x[i]) * dx + (b - z[i]) * dz) / (dx * dx + dz * dz), 0.0, 1.0);
                var tmp0_1 = x[i] + dx * t - a;
                // Inline function 'kotlin.math.hypot' call
                var y = z[i] + dz * t - b;
                if (hypot(tmp0_1, y) < r - 0.06) {
                  tmp$ret$2 = true;
                  break $l$block_1;
                }
              }
               while (!(element_0 === last_0));
            tmp$ret$2 = false;
          }
          if (tmp$ret$2) {
            tmp$ret$0 = true;
            break $l$block_2;
          }
        }
         while (!(element === last));
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function stakes($this, x, z, r) {
    var done = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = x.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          $l$loop: do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a = x[i] + ((q % 2 | 0) === 0 ? -1 : 1) * (r + 0.02);
            var b = z[i] + (q < 2 ? -1 : 1) * (r + 0.02);
            var tmp;
            var tmp_0;
            var tmp0 = get_indices_0(x);
            var tmp$ret$0;
            $l$block_0: {
              // Inline function 'kotlin.collections.any' call
              var tmp_1;
              if (isInterface(tmp0, Collection)) {
                tmp_1 = tmp0.q();
              } else {
                tmp_1 = false;
              }
              if (tmp_1) {
                tmp$ret$0 = false;
                break $l$block_0;
              }
              var inductionVariable_1 = tmp0.t_1;
              var last_0 = tmp0.u_1;
              if (inductionVariable_1 <= last_0)
                do {
                  var element = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var it = element;
                  var tmp_2;
                  // Inline function 'kotlin.math.abs' call
                  var x_0 = x[it] - a;
                  if (Math.abs(x_0) < r - 0.05) {
                    // Inline function 'kotlin.math.abs' call
                    var x_1 = z[it] - b;
                    tmp_2 = Math.abs(x_1) < r - 0.05;
                  } else {
                    tmp_2 = false;
                  }
                  if (tmp_2) {
                    tmp$ret$0 = true;
                    break $l$block_0;
                  }
                }
                 while (!(element === last_0));
              tmp$ret$0 = false;
            }
            if (tmp$ret$0) {
              tmp_0 = true;
            } else {
              var tmp$ret$4;
              $l$block_2: {
                // Inline function 'kotlin.collections.any' call
                var tmp_3;
                if (isInterface(done, Collection)) {
                  tmp_3 = done.q();
                } else {
                  tmp_3 = false;
                }
                if (tmp_3) {
                  tmp$ret$4 = false;
                  break $l$block_2;
                }
                var _iterator__ex2g4s = done.f();
                while (_iterator__ex2g4s.g()) {
                  var element_0 = _iterator__ex2g4s.h();
                  var tmp0_0 = element_0[0] - a;
                  // Inline function 'kotlin.math.hypot' call
                  var y = element_0[1] - b;
                  if (hypot(tmp0_0, y) < 1.9) {
                    tmp$ret$4 = true;
                    break $l$block_2;
                  }
                }
                tmp$ret$4 = false;
              }
              tmp_0 = tmp$ret$4;
            }
            if (tmp_0) {
              tmp = true;
            } else {
              tmp = roped($this, x, z, a, b, r);
            }
            if (tmp)
              continue $l$loop;
            // Inline function 'kotlin.floatArrayOf' call
            var tmp$ret$7 = new Float32Array([a, b]);
            done.n(tmp$ret$7);
            put_3($this, 30, a, b, i * 1.0, 0.92);
            $this.yx_1.nx(a, b, 0.42, shade($this, $this.fy_1, 1.35), 0.5);
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable <= last);
  }
  function dock($this, p) {
    var f = p.ig_1;
    var top = -2.35 - 1.9;
    water($this, f, top);
    town($this, top - 1.3);
    var tmp = 0;
    var tmp_0 = p.fg_1;
    var tmp_1 = new Float32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = p.jz(tmp_2);
      tmp = tmp + 1 | 0;
    }
    var x = tmp_1;
    var tmp_3 = 0;
    var tmp_4 = p.fg_1;
    var tmp_5 = new Float32Array(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      tmp_5[tmp_6] = p.kz(tmp_6);
      tmp_3 = tmp_3 + 1 | 0;
    }
    var z = tmp_5;
    var r = 1.5 / 2 + 0.27;
    var low = max(z) + r;
    var shoreAt = low + 1.7;
    land($this, shoreAt);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_indices_0(z);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.t_1;
    var last = tmp0.u_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (z[element] > max(z) - 0.2) {
          destination.n(element);
        }
      }
       while (!(element === last));
    var tmp$ret$5;
    $l$block: {
      // Inline function 'kotlin.collections.minBy' call
      var iterator = destination.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$();
      var minElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$5 = minElem;
        break $l$block;
      }
      // Inline function 'kotlin.math.abs' call
      var x_0 = x[minElem];
      var minValue = Math.abs(x_0);
      do {
        var e = iterator.h();
        // Inline function 'kotlin.math.abs' call
        var x_1 = x[e];
        var v = Math.abs(x_1);
        if (compareTo_0(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$5 = minElem;
    }
    var i = tmp$ret$5;
    var b = x[i];
    $this.zx_1.ux(b - 0.82, z[i], b + 0.82, shoreAt + 1.6, 0.3, shade($this, $this.jy_1, 0.7), 0.1, 0.5 - 0.36);
    $this.zx_1.ux(b - 0.72, z[i], b + 0.72, shoreAt + 1.55, 0.05, $this.jy_1, 0.1, 0.5 - 0.07, VOID, true);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable_0 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_0 < last_0) {
      var q = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      put_3($this, 30, b + q * 0.9, low + 0.9, 0.0, 0.85);
    }
    var inductionVariable_1 = 0;
    var last_1 = x.length - 1 | 0;
    if (inductionVariable_1 <= last_1)
      do {
        var k = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        shadow($this, x[k], z[k], r);
      }
       while (inductionVariable_1 <= last_1);
    planks($this, x, z, r);
    stakes($this, x, z, r);
    sides($this, p.gg_1, top - 1.0, low + 1.2);
    ends($this, p.gg_1);
  }
  function shadow($this, x, z, r) {
    return $this.yx_1.lx(x - r - 0.16, z - r - 0.1, x + r + 0.16, z + r + 0.32, shade($this, $this.fy_1, 0.74), 0.5, 0.6);
  }
  function ends($this, half) {
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var q = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      put_3($this, 34, q * (half + 1.1), -2.35 + 0.4, 0.0, 0.85, 16762394);
    }
  }
  function bay($this, p) {
    var f = p.ig_1;
    water($this, f, f[1] - 3.4);
    town($this, f[1] - 2.6);
    var low = f[3] + 0.4;
    land($this, low + 0.5);
    var lit = shade($this, $this.fy_1, 1.22);
    var inductionVariable = 0;
    var last = p.fg_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = p.jz(i);
        var z = p.kz(i);
        $this.yx_1.nx(x + 0.12, z + 0.2, 0.7, shade($this, $this.fy_1, 0.74), 0.6);
        $this.yx_1.nx(x, z, 0.78, lit, 0.6);
        $this.zx_1.ux(x - 0.56, z - 0.56, x + 0.56, z + 0.56, 0.3, shade($this, $this.jy_1, 0.7), 0.56, 0.5 - 0.34);
        $this.zx_1.ux(x - 0.5, z - 0.5, x + 0.5, z + 0.5, 0.05, $this.jy_1, 0.5, 0.5 - 0.05, VOID, true);
      }
       while (inductionVariable < last);
    sides($this, p.gg_1, f[1], low);
  }
  function pier($this, p) {
    var f = p.kf_1;
    var top = -2.9 - 5.9;
    water($this, f, top);
    town($this, top - 1.2);
    var h = p.if_1;
    var z0 = 0.1 - 0.72;
    var z1 = p.jf_1;
    land($this, z1 + 1.7);
    var rim = shade($this, $this.jy_1, 0.7);
    $this.yx_1.lx(-h - 0.2, z0 - 0.1, h + 0.2, z1 + 0.35, shade($this, $this.fy_1, 0.74), 0.6, 0.6);
    $this.zx_1.ux(-h, z0, h, z1, 0.3, rim, 0.5, 0.5 - 0.34);
    $this.zx_1.ux(-h + 0.13, z0 + 0.13, h - 0.13, z1 - 0.13, 0.05, $this.jy_1, 0.4, 0.5 - 0.05, VOID, true);
    var sail = shade($this, $this.jy_1, 1.16);
    $this.zx_1.ux(-h + 0.4, 0.1 - 0.56, h - 0.4, 0.1 + 0.6, 0.03, shade($this, $this.jy_1, 0.8), 0.5, 0.5 - 0.01);
    $this.zx_1.ux(-h + 0.4, 1.75 - 0.72, h - 0.4, z1 - 0.4, 0.03, sail, 0.4, 0.5 - 0.01, VOID, false);
    $this.zx_1.ux(-0.8, z1 - 0.4, 0.8, z1 + 3.2, 0.3, rim, 0.1, 0.5 - 0.36);
    $this.zx_1.ux(-0.7, z1 - 0.4, 0.7, z1 + 3.1, 0.05, $this.jy_1, 0.1, 0.5 - 0.07, VOID, true);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var q = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var z = z0 + 0.1;
      while (z < z1 + 0.2) {
        put_3($this, 30, q * (h + 0.03), z, 0.0, 0.95);
        $this.yx_1.nx(q * (h + 0.03), z, 0.42, shade($this, $this.fy_1, 1.35), 0.5);
        z = z + 2.6;
      }
    }
    var inductionVariable_0 = 0;
    var last_0 = p.cf_1.gl_1;
    if (inductionVariable_0 <= last_0)
      $l$loop: do {
        var k = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var x = p.lz(0) - 1.85 + k * 3.7;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(x) > h + 1.6)
          continue $l$loop;
        $this.yx_1.lx(x - 0.5, -2.9 - 1.5, x + 0.5, z0 + 0.3, shade($this, $this.fy_1, 0.74), 0.2, 0.6);
        $this.zx_1.ux(x - 0.36, -2.9 - 1.7, x + 0.36, z0 + 0.2, 0.3, rim, 0.12, 0.5 - 0.36);
        $this.zx_1.ux(x - 0.28, -2.9 - 1.62, x + 0.28, z0 + 0.2, 0.05, $this.jy_1, 0.1, 0.5 - 0.07, VOID, true);
        put_3($this, 30, x - 0.3, -2.9 - 1.6, 0.0, 0.8);
        put_3($this, 30, x + 0.3, -2.9 - 1.6, 0.0, 0.8);
      }
       while (!(k === last_0));
    sides($this, h, top - 1.0, z1 + 1.2);
  }
  function shade($this, c, k) {
    // Inline function 'kotlin.math.min' call
    var b = (c >> 16 & 255) * k;
    var tmp$ret$0 = Math.min(255.0, b);
    var tmp = numberToInt(tmp$ret$0) << 16;
    // Inline function 'kotlin.math.min' call
    var b_0 = (c >> 8 & 255) * k;
    var tmp$ret$1 = Math.min(255.0, b_0);
    var tmp_0 = tmp | numberToInt(tmp$ret$1) << 8;
    // Inline function 'kotlin.math.min' call
    var b_1 = (c & 255) * k;
    var tmp$ret$2 = Math.min(255.0, b_1);
    return tmp_0 | numberToInt(tmp$ret$2);
  }
  function grove($this, x0, z0, x1, z1, seed, step) {
    step = step === VOID ? 3.4 : step;
    var r = new SplittableRandom(fromInt(seed));
    var z = z0;
    while (z < z1) {
      var x = x0;
      while (x < x1) {
        var k = r.iz();
        var px = x + r.iz() * step * 0.7;
        var pz = z + r.iz() * step * 0.7;
        var i = r.em(99);
        if (k < 0.42) {
          wood($this, px, pz, r.iz() * 6, 0.85 + r.iz() * 0.5, i);
        } else if (k < 0.66) {
          shrub($this, px, pz, r.iz() * 6, 0.8 + r.iz() * 0.5, i);
        } else if (k < 0.71) {
          switch ($this.dy_1) {
            case 1:
              var tmp = r.iz() * 6;
              // Inline function 'kotlin.intArrayOf' call

              var tmp$ret$0 = new Int32Array([15881835, 16762394, 3054591]);
              put_3($this, 12, px, pz, tmp, 0.95, tmp$ret$0[i % 3 | 0]);
              break;
            case 2:
              put_3($this, 17, px, pz, 0.0, 0.9);
              break;
            case 3:
              put_3($this, 14, px, pz, 0.3, 0.85, 15881835);
              break;
            case 4:
              put_3($this, 25, px, pz, 0.0, 1.0, 3528388);
              break;
            default:
              break;
          }
        }
        x = x + step;
      }
      z = z + step;
    }
  }
  function Lifted(s, y) {
    this.mz_1 = s;
    this.nz_1 = y;
  }
  protoOf(Lifted).oz = function (x0, z0, x1, z1, h, c, r, base, glow) {
    return this.mz_1.ux(x0, z0, x1, z1, h, c, r, base + this.nz_1, glow);
  };
  protoOf(Lifted).pz = function (x0, z0, x1, z1, h, c, r, base, glow, $super) {
    r = r === VOID ? 0.15 : r;
    base = base === VOID ? 0.0 : base;
    glow = glow === VOID ? 0 : glow;
    var tmp;
    if ($super === VOID) {
      this.oz(x0, z0, x1, z1, h, c, r, base, glow);
      tmp = Unit_instance;
    } else {
      tmp = $super.oz.call(this, x0, z0, x1, z1, h, c, r, base, glow);
    }
    return tmp;
  };
  function station($this, x0, x1, z) {
    var s = new Lifted($this.zx_1, $this.gy_1);
    var wall = 16773596;
    var roof = $this.xx_1.xy_1;
    var mid = (x0 + x1) / 2;
    var dark = shade($this, roof, 0.82);
    s.pz(x0, z - 5.0, x1, z, 3.0, wall, 0.3);
    s.pz(x0 - 0.06, z - 0.3, x1 + 0.06, z + 0.08, 0.34, 14267532, 0.1);
    s.pz(x0 - 0.3, z - 5.3, x1 + 0.3, z + 0.22, 0.34, dark, 0.35, 2.9);
    s.pz(x0 - 0.3, z - 0.16, x1 + 0.3, z + 0.24, 0.3, 16777215, 0.15, 3.2);
    s.pz(x0 + 0.1, z - 4.9, x1 - 0.1, z - 0.26, 0.1, roof, 0.25, 3.22);
    var x = x0 + 0.6;
    while (x < x1 - 0.5) {
      s.pz(x, z - 4.7, x + 0.09, z - 0.5, 0.05, shade($this, roof, 1.12), 0.04, 3.3);
      x = x + 0.8;
    }
    var n = numberToInt((x1 - x0) / 2.1);
    var w = (x1 - x0) / n;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = x0 + i * w + 0.3;
        var e = x0 + (i + 1 | 0) * w - 0.3;
        if ((i % 3 | 0) === 1) {
          s.pz(a, z - 0.02, e, z + 0.07, 1.75, 16777215, 0.05);
          s.pz(a + 0.1, z, e - 0.1, z + 0.1, 1.65, 6063830, 0.04);
          s.pz((a + e) / 2 - 0.03, z, (a + e) / 2 + 0.03, z + 0.12, 1.65, 16777215, 0.02);
        } else {
          s.pz(a, z - 0.02, e, z + 0.08, 1.05, 16777215, 0.05, 0.7);
          s.oz(a + 0.1, z, e - 0.1, z + 0.1, 0.87, $this.dy_1 === 4 ? 16768910 : 10213621, 0.04, 0.79, $this.dy_1 === 4 ? 150 : 0);
          s.pz(a - 0.06, z, e + 0.06, z + 0.26, 0.12, 14267532, 0.04, 0.58);
          var inductionVariable_0 = 0;
          if (inductionVariable_0 <= 3)
            do {
              var q = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var tmp = a + 0.1 + q * (e - a - 0.3) / 3;
              var tmp_0 = z + 0.06;
              var tmp_1 = a + 0.22 + q * (e - a - 0.3) / 3;
              var tmp_2 = z + 0.22;
              // Inline function 'kotlin.intArrayOf' call
              var tmp$ret$0 = new Int32Array([16743578, 16766042, 16777215, 12159999]);
              s.pz(tmp, tmp_0, tmp_1, tmp_2, 0.14, tmp$ret$0[(q + i | 0) % 4 | 0], 0.05, 0.7);
            }
             while (inductionVariable_0 <= 3);
        }
      }
       while (inductionVariable < n);
    var m = imul(numberToInt((x1 - x0) / 0.72) / 2 | 0, 2) + 1 | 0;
    var u = (x1 - x0 + 0.2) / m;
    s.pz(x0 - 0.1, z - 0.05, x1 + 0.1, z + 0.82, 0.1, 16777215, 0.05, 2.25);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < m)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var a_0 = x0 - 0.1 + i_0 * u;
        if ((i_0 % 2 | 0) === 0) {
          s.pz(a_0, z - 0.05, a_0 + u, z + 0.8, 0.03, roof, 0.02, 2.35);
        }
        s.pz(a_0 + 0.02, z + 0.68, a_0 + u - 0.02, z + 0.94, 0.07, (i_0 % 2 | 0) === 0 ? roof : 16777215, 0.13, 2.24);
      }
       while (inductionVariable_1 < m);
    if ($this.dy_1 === 4) {
      $this.by_1.n(new Pool(mid - (x1 - x0) * 0.25, z + 1.6, (x1 - x0) * 0.32, 16767370, 0.42, $this.gy_1));
      $this.by_1.n(new Pool(mid + (x1 - x0) * 0.25, z + 1.6, (x1 - x0) * 0.32, 16767370, 0.42, $this.gy_1));
    }
    if ($this.dy_1 === 4 || $this.dy_1 === 3) {
      var inductionVariable_2 = 0;
      var last = numberToInt((x1 - x0) / 0.62);
      if (inductionVariable_2 <= last)
        do {
          var i_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var a_1 = x0 + i_1 * 0.62;
          // Inline function 'kotlin.math.sin' call
          var x_0 = i_1 * 3.141592653589793 / 5;
          // Inline function 'kotlin.math.abs' call
          var x_1 = Math.sin(x_0);
          var y = 2.2 - 0.12 * Math.abs(x_1);
          var tmp_3 = a_1 - 0.07;
          var tmp_4 = z + 0.92;
          var tmp_5 = a_1 + 0.07;
          var tmp_6 = z + 1.06;
          // Inline function 'kotlin.intArrayOf' call
          var tmp$ret$3 = new Int32Array([16766282, 16743578, 8184063, 10219660]);
          s.oz(tmp_3, tmp_4, tmp_5, tmp_6, 0.15, tmp$ret$3[i_1 % 4 | 0], 0.07, y, $this.dy_1 === 4 ? 230 : 90);
        }
         while (!(i_1 === last));
    }
    if ($this.dy_1 === 3) {
      s.pz(x0 - 0.34, z - 0.34, x1 + 0.34, z + 0.3, 0.16, 16777215, 0.16, 3.46);
      s.pz(x0 - 0.34, z - 5.34, x0 + 0.3, z + 0.2, 0.16, 16777215, 0.16, 3.2);
      s.pz(x1 - 0.3, z - 5.34, x1 + 0.34, z + 0.2, 0.16, 16777215, 0.16, 3.2);
      var inductionVariable_3 = 0;
      if (inductionVariable_3 <= 4)
        do {
          var i_2 = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          var a_2 = x0 + (i_2 + 0.5) * (x1 - x0) / 5;
          s.pz(a_2 - 1.1 - (i_2 % 2 | 0) * 0.3, z - 1.5 - (i_2 % 3 | 0) * 0.4, a_2 + 0.9, z - 0.3, 0.1, 16777215, 0.5, 3.3);
        }
         while (inductionVariable_3 <= 4);
    }
    var y_0 = 3.32;
    var c = z - 2.6;
    var blue = 3108836;
    s.pz(mid - 1.5, c - 1.5, mid + 1.5, c + 1.5, 0.1, 16777215, 1.5, y_0);
    s.pz(mid - 1.32, c - 1.32, mid + 1.32, c + 1.32, 0.1, blue, 1.32, y_0 + 0.04);
    var w1 = y_0 + 0.1;
    s.pz(mid - 0.24, c - 1.0, mid + 0.24, c - 0.52, 0.1, 16777215, 0.24, w1);
    s.pz(mid - 0.1, c - 0.86, mid + 0.1, c - 0.66, 0.1, blue, 0.1, w1 + 0.03);
    s.pz(mid - 0.09, c - 0.55, mid + 0.09, c + 0.88, 0.1, 16777215, 0.05, w1);
    s.pz(mid - 0.42, c - 0.36, mid + 0.42, c - 0.2, 0.1, 16777215, 0.06, w1);
    var inductionVariable_4 = 0;
    if (inductionVariable_4 <= 10)
      do {
        var q_0 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var a_3 = (0.06 + q_0 * 0.088) * 3.141592653589793;
        // Inline function 'kotlin.math.cos' call
        var px = mid + Math.cos(a_3) * 0.74;
        var tmp_7 = c + 0.1;
        // Inline function 'kotlin.math.sin' call
        var pz = tmp_7 + Math.sin(a_3) * 0.74;
        s.pz(px - 0.1, pz - 0.1, px + 0.1, pz + 0.1, 0.1, 16777215, 0.1, w1);
      }
       while (inductionVariable_4 <= 10);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable_5 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_5 < last_0) {
      var q_1 = indexedObject[inductionVariable_5];
      inductionVariable_5 = inductionVariable_5 + 1 | 0;
      var inductionVariable_6 = 0;
      if (inductionVariable_6 <= 1)
        $l$loop: do {
          var k = inductionVariable_6;
          inductionVariable_6 = inductionVariable_6 + 1 | 0;
          var a_4 = mid + q_1 * ((x1 - x0) * (0.26 + k * 0.15));
          if (a_4 - 0.8 < x0 || a_4 + 0.8 > x1)
            continue $l$loop;
          s.pz(a_4 - 0.7, c - 0.7, a_4 + 0.7, c + 0.7, 0.42, 15265272, 0.16, 3.28);
          s.pz(a_4 - 0.52, c - 0.52, a_4 + 0.52, c + 0.52, 0.05, 12174814, 0.52, 3.7);
          s.pz(a_4 - 0.2, c - 0.2, a_4 + 0.2, c + 0.2, 0.05, 15265272, 0.2, 3.74);
        }
         while (inductionVariable_6 <= 1);
    }
  }
  function meadow($this, x0, z0, x1, z1, seed, n) {
    var r = new SplittableRandom(fromInt(seed));
    var tuft = shade($this, $this.xx_1.ky_1, 0.88);
    var lit = shade($this, $this.xx_1.ky_1, 1.07);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = x0 + r.iz() * (x1 - x0);
        var z = z0 + r.iz() * (z1 - z0);
        var k = r.em(10);
        if ($this.dy_1 === 1) {
          if (k < 6) {
            $this.yx_1.mx(x, z, x + 0.9 + r.iz() * 1.3, z + 0.07, tuft, 0.035);
          } else {
            var tmp = x + 0.13;
            var tmp_0 = z + 0.11;
            // Inline function 'kotlin.intArrayOf' call
            var tmp$ret$2 = new Int32Array([16777215, 16763312, 16234437, 15255450]);
            $this.yx_1.mx(x, z, tmp, tmp_0, tmp$ret$2[k - 6 | 0], 0.05);
          }
        } else if ($this.dy_1 === 3) {
          if (k < 6) {
            $this.yx_1.mx(x, z, x + 0.8 + r.iz() * 1.2, z + 0.4 + r.iz() * 0.4, k < 3 ? shade($this, $this.xx_1.ky_1, 0.96) : 16777215, 0.4);
          } else {
            var inductionVariable_0 = 0;
            if (inductionVariable_0 <= 3)
              do {
                var q = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                $this.yx_1.mx(x + q * 0.34, z + (q % 2 | 0) * 0.16, x + q * 0.34 + 0.13, z + (q % 2 | 0) * 0.16 + 0.2, shade($this, $this.xx_1.ky_1, 0.9), 0.06);
              }
               while (inductionVariable_0 <= 3);
          }
        } else if ($this.dy_1 === 2 && k > 2) {
          var inductionVariable_1 = 0;
          var last = k % 3 | 0;
          if (inductionVariable_1 <= last)
            do {
              var q_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var c = $this.ey_1[(k + q_0 | 0) % $this.ey_1.length | 0];
              var a = r.iz() * 6;
              var px = x + q_0 * 0.4;
              var pz = z + r.iz() * 0.5;
              // Inline function 'kotlin.math.cos' call
              var tmp_1 = px + Math.cos(a) * 0.2;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$4 = Math.sin(a);
              var i = $this.yx_1.fx(tmp_1, 0.0, pz + tmp$ret$4 * 0.2, c);
              // Inline function 'kotlin.math.sin' call
              var tmp_2 = px - Math.sin(a) * 0.1;
              // Inline function 'kotlin.math.cos' call
              var tmp$ret$6 = Math.cos(a);
              var m = $this.yx_1.fx(tmp_2, 0.0, pz + tmp$ret$6 * 0.1, c);
              // Inline function 'kotlin.math.cos' call
              var tmp_3 = px - Math.cos(a) * 0.2;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$8 = Math.sin(a);
              var w = $this.yx_1.fx(tmp_3, 0.0, pz - tmp$ret$8 * 0.2, c);
              // Inline function 'kotlin.math.sin' call
              var tmp_4 = px + Math.sin(a) * 0.1;
              // Inline function 'kotlin.math.cos' call
              var tmp$ret$10 = Math.cos(a);
              var u = $this.yx_1.fx(tmp_4, 0.0, pz - tmp$ret$10 * 0.1, c);
              $this.yx_1.gx(i, m, w);
              $this.yx_1.gx(i, w, u);
            }
             while (!(q_0 === last));
        } else if (k < 4) {
          var inductionVariable_2 = 0;
          if (inductionVariable_2 <= 2)
            do {
              var q_1 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              $this.yx_1.mx(x + q_1 * 0.13, z - (q_1 === 1 ? 0.16 : 0.05), x + q_1 * 0.13 + 0.06, z + 0.14, tuft, 0.03);
            }
             while (inductionVariable_2 <= 2);
        } else if (k < 7) {
          $this.yx_1.mx(x, z, x + 0.5 + r.iz(), z + 0.3 + r.iz() * 0.4, lit, 0.3);
        } else {
          var tmp_5;
          if ($this.dy_1 === 4) {
            // Inline function 'kotlin.intArrayOf' call
            tmp_5 = new Int32Array([10217727, 12033023, 8189408]);
          } else {
            // Inline function 'kotlin.intArrayOf' call
            tmp_5 = new Int32Array([16777215, 16769658, 16752059]);
          }
          var c_0 = tmp_5[k - 7 | 0];
          var inductionVariable_3 = 0;
          if (inductionVariable_3 <= 4)
            do {
              var q_2 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + 1 | 0;
              var a_0 = q_2 * 1.2566;
              // Inline function 'kotlin.math.cos' call
              var tmp_6 = x + Math.cos(a_0) * 0.1 - 0.06;
              // Inline function 'kotlin.math.sin' call
              var tmp_7 = z + Math.sin(a_0) * 0.1 - 0.06;
              // Inline function 'kotlin.math.cos' call
              var tmp_8 = x + Math.cos(a_0) * 0.1 + 0.06;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$16 = Math.sin(a_0);
              $this.yx_1.mx(tmp_6, tmp_7, tmp_8, z + tmp$ret$16 * 0.1 + 0.06, c_0, 0.06);
            }
             while (inductionVariable_3 <= 4);
          $this.yx_1.mx(x - 0.045, z - 0.045, x + 0.045, z + 0.045, 16758587, 0.045);
        }
      }
       while (inductionVariable < n);
  }
  function Set3$town$lambda(this$0, $z) {
    return function () {
      grove(this$0, -44.0, $z - 33.0, 44.0, $z - 9.4, 9, 3.3);
      return Unit_instance;
    };
  }
  function Set3(play, look) {
    this.xx_1 = look;
    this.yx_1 = new Sketch();
    this.zx_1 = new Sketch();
    this.ay_1 = ArrayList_init_$Create$();
    this.by_1 = ArrayList_init_$Create$();
    this.cy_1 = 1.0E9;
    this.dy_1 = indexOf(get_LOOKS(), this.xx_1);
    this.ey_1 = get_LEAVES()[this.dy_1];
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.fy_1 = (new Int32Array([3520223, 3128282, 4892623, 7320548, 2908070]))[this.dy_1];
    this.gy_1 = 0.0;
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.hy_1 = (new Int32Array([16179118, 16244650, 15453082, 15002358, 8226488]))[this.dy_1];
    var tmp_1 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_1.iy_1 = (new Int32Array([11120828, 14207416, 11902099, 14477045, 6188192]))[this.dy_1];
    var tmp_2 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_2.jy_1 = (new Int32Array([14526059, 15119740, 13602651, 13213300, 10259118]))[this.dy_1];
    build_0(this, play);
  }
  var properties_initialized_Ground_kt_bllqc7;
  function _init_properties_Ground_kt__c62hd3() {
    if (!properties_initialized_Ground_kt_bllqc7) {
      properties_initialized_Ground_kt_bllqc7 = true;
      PROPS = listOf_0(['tree', 'bush', 'lamp', 'cone', 'post', 'bench', 'flowers', 'pine', 'snowpine', 'fir', 'palm', 'snowbush', 'parasol', 'fountain', 'snowman', 'pumpkin', 'rock', 'pile', 'castle', 'ball', 'picnic', 'hay', 'boat', 'tent', 'fire', 'mushroom', 'fence', 'barrel', 'crate', 'ring', 'stake', 'lighthouse', 'gull', 'anchor', 'buoy']);
      // Inline function 'kotlin.floatArrayOf' call
      FOOT = new Float32Array([0.34, 0.34, 0.02, 0.0, 0.0, 0.0, 0.3, 0.5, 0.5, 0.6, 0.1, 0.34, 0.1, 1.2, 0.3, 0.2, 0.3, 0.45, 0.5, 0.1, 0.5, 0.4, 0.0, 0.75, 0.3, 0.1, 0.0, 0.3, 0.36, 0.3, 0.0, 1.4, 0.12, 0.2, 0.3]);
    }
  }
  function get_PAINT() {
    _init_properties_Look_kt__3w9ku7();
    return PAINT;
  }
  var PAINT;
  function get_LOOKS() {
    _init_properties_Look_kt__3w9ku7();
    return LOOKS;
  }
  var LOOKS;
  function get_LEAVES() {
    _init_properties_Look_kt__3w9ku7();
    return LEAVES;
  }
  var LEAVES;
  function Look(grass, pave, paveDark, road, lot, line, belt, bay, leaf, sky, sun, earth, shade, roof) {
    this.ky_1 = grass;
    this.ly_1 = pave;
    this.my_1 = paveDark;
    this.ny_1 = road;
    this.oy_1 = lot;
    this.py_1 = line;
    this.qy_1 = belt;
    this.ry_1 = bay;
    this.sy_1 = leaf;
    this.ty_1 = sky;
    this.uy_1 = sun;
    this.vy_1 = earth;
    this.wy_1 = shade;
    this.xy_1 = roof;
  }
  function red(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 16 & 255) / 255.0;
  }
  function green(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 8 & 255) / 255.0;
  }
  function blue(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 & 255) / 255.0;
  }
  var properties_initialized_Look_kt_8s0e2n;
  function _init_properties_Look_kt__3w9ku7() {
    if (!properties_initialized_Look_kt_8s0e2n) {
      properties_initialized_Look_kt_8s0e2n = true;
      // Inline function 'kotlin.intArrayOf' call
      PAINT = new Int32Array([15874635, 3046911, 3129166, 16762394, 10178546, 16745504, 16741564, 2345192, 10117960, 15331064]);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      LOOKS = [new Look(10411132, 16245700, 15124380, 6647436, 13883880, 16777215, 9213883, 7634588, 7325532, 12175858, 16773594, 9275046, 12576501, 16743014), new Look(15980444, 16509402, 15781298, 6187660, 13355484, 16777215, 7317444, 7569830, 6472842, 12571384, 16772043, 10521746, 16771519, 3719120), new Look(15313260, 16178886, 14792086, 6249085, 13221583, 16774110, 11565211, 7630227, 16091962, 13089252, 16769208, 9729164, 16766376, 15229244), new Look(15660285, 14477045, 12767720, 6122643, 12635362, 16777215, 8297168, 7505328, 11132128, 12899834, 16184319, 9411522, 14872319, 6000111), new Look(5009054, 11121373, 8884678, 4146799, 9410758, 16773296, 6253496, 5528978, 4169871, 10464754, 14276351, 5987478, 3820678, 9333736)];
      // Inline function 'kotlin.intArrayOf' call
      var tmp = new Int32Array([7325532, 5748579, 9098334, 5091180, 7982182]);
      // Inline function 'kotlin.intArrayOf' call
      var tmp_0 = new Int32Array([5620866, 7326574, 4437386]);
      // Inline function 'kotlin.intArrayOf' call
      var tmp_1 = new Int32Array([16091962, 15229244, 16365887, 14043466, 14721594]);
      // Inline function 'kotlin.intArrayOf' call
      var tmp_2 = new Int32Array([5220248, 6272430, 4689822]);
      // Inline function 'kotlin.intArrayOf' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      LEAVES = [tmp, tmp_0, tmp_1, tmp_2, new Int32Array([4169871, 3377568, 5208260, 3972216])];
    }
  }
  function get_THINGS() {
    _init_properties_Scene_kt__amsuee();
    return THINGS;
  }
  var THINGS;
  function closeUp($this, f) {
    var x = (f[0] + f[2]) / 2;
    var tmp;
    var tmp_0 = $this.rb_1;
    if (tmp_0 instanceof CargoPlay) {
      tmp = 1.75 + 2.0;
    } else {
      tmp = 3.0;
    }
    var z = tmp;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([x - 3.6, z - 3.4, x + 3.6, z + 3.4]);
  }
  function _get_body__d4fd9l($this) {
    var tmp = $this.xc_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('body');
    }
  }
  function _get_cord__d4zfql($this) {
    var tmp = $this.yc_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('cord');
    }
  }
  function _get_bodyShadow__pqk0vd($this) {
    var tmp = $this.zc_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('bodyShadow');
    }
  }
  function _get_cordShadow__xbedcj($this) {
    var tmp = $this.ad_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('cordShadow');
    }
  }
  function _get_paint__cyfb9p($this) {
    var tmp = $this.bd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('paint');
    }
  }
  function _get_blob__d4dnwu($this) {
    var tmp = $this.cd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blob');
    }
  }
  function _get_part__dbvu0o($this) {
    var tmp = $this.dd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('part');
    }
  }
  function _get_glyph__h1hxaz($this) {
    var tmp = $this.ed_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('glyph');
    }
  }
  function _get_pins__dc0ux9($this) {
    var tmp = $this.fd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pins');
    }
  }
  function _get_buoy__d4jfce($this) {
    var tmp = $this.gd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('buoy');
    }
  }
  function _get_hole__d7qaa3($this) {
    var tmp = $this.hd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('hole');
    }
  }
  function _get_plate__csikjp($this) {
    var tmp = $this.id_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('plate');
    }
  }
  function _get_hook__d7qcnc($this) {
    var tmp = $this.jd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('hook');
    }
  }
  function _get_ship__ddnhxr($this) {
    var tmp = $this.kd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('ship');
    }
  }
  function _get_tug__e6hjkb($this) {
    var tmp = $this.ld_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('tug');
    }
  }
  function _get_gull__d7abrx($this) {
    var tmp = $this.md_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('gull');
    }
  }
  function _get_spot__ddsqdl($this) {
    var tmp = $this.nd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('spot');
    }
  }
  function _get_cords__iw5qn8($this) {
    var tmp = $this.od_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('cords');
    }
  }
  function _get_prop__dc6mh4($this) {
    var tmp = $this.pd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('prop');
    }
  }
  function _get_one__e6e7e3($this) {
    var tmp = $this.qd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('one');
    }
  }
  function _get_pools__cqmejq($this) {
    var tmp = $this.rd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pools');
    }
  }
  function _get_blobs__jewp9h($this) {
    var tmp = $this.ud_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blobs');
    }
  }
  function _get_parts__cy9fyn($this) {
    var tmp = $this.vd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('parts');
    }
  }
  function _get_signs__bexdc5($this) {
    var tmp = $this.wd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('signs');
    }
  }
  function _get_all__e6589c($this) {
    var tmp = $this.xd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('all');
    }
  }
  function _get_opaque__gufa4q($this) {
    var tmp = $this.yd_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('opaque');
    }
  }
  function tubing($this, spans, sides) {
    var s = new Sketch();
    var inductionVariable = 0;
    if (inductionVariable <= spans)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < sides)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a = imul(k, 2) * 3.141592653589793 / sides;
            // Inline function 'kotlin.math.cos' call
            var tmp = Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var tmp_0 = Math.sin(a);
            var tmp_1 = i / spans;
            // Inline function 'kotlin.math.cos' call
            var tmp_2 = Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$3 = Math.sin(a);
            s.fx(tmp, tmp_0, tmp_1, 16777215, tmp_2, tmp$ret$3, 0.0);
          }
           while (inductionVariable_0 < sides);
      }
       while (!(i === spans));
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < spans)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < sides)
          do {
            var k_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var a_0 = imul(i_0, sides) + k_0 | 0;
            var b = imul(i_0, sides) + ((k_0 + 1 | 0) % sides | 0) | 0;
            s.gx(a_0, b + sides | 0, b);
            s.gx(a_0, a_0 + sides | 0, b + sides | 0);
          }
           while (inductionVariable_2 < sides);
      }
       while (inductionVariable_1 < spans);
    return s.vx($this.ob_1);
  }
  function place_0($this, x, z, d) {
    $this.me_1[0] = x;
    var tmp = $this.me_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.rc_1;
    tmp[1] = Math.sin(x_0) * d + $this.sc_1;
    var tmp_0 = $this.me_1;
    // Inline function 'kotlin.math.cos' call
    var x_1 = $this.rc_1;
    tmp_0[2] = z + Math.cos(x_1) * d;
    M4_instance.iw($this.ae_1, $this.me_1[0], $this.me_1[1], $this.me_1[2], x, $this.sc_1, z, 0.0, 1.0, 0.0);
    M4_instance.jw($this.be_1, 21.0, $this.nc_1 / $this.oc_1, d * 0.55, d * 2.2);
    M4_instance.hw($this.ce_1, $this.be_1, $this.ae_1);
  }
  function toScreen($this, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.pe_1[i] = $this.ce_1[i] * x + $this.ce_1[4 + i | 0] * y + $this.ce_1[8 + i | 0] * z + $this.ce_1[12 + i | 0];
      }
       while (inductionVariable <= 3);
    $this.pe_1[0] = ($this.pe_1[0] / $this.pe_1[3] * 0.5 + 0.5) * $this.nc_1;
    $this.pe_1[1] = (0.5 - $this.pe_1[1] / $this.pe_1[3] * 0.5) * $this.oc_1;
  }
  function aim($this) {
    if ($this.uc_1)
      return Unit_instance;
    var tmp0_safe_receiver = $this.rb_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qz();
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = $this.dc_1 ? closeUp($this, tmp1_safe_receiver) : tmp1_safe_receiver;
    }
    var tmp2_elvis_lhs = tmp;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var f = tmp_0;
    if ($this.nc_1 <= 1 || $this.ac_1 - $this.yb_1 < 9 || $this.bc_1 - $this.zb_1 < 9)
      return Unit_instance;
    var x = (f[0] + f[2]) / 2;
    var z = (f[1] + f[3]) / 2;
    var d = 60.0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 24)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        place_0($this, x, z, d);
        var x0 = 1.0E9;
        var x1 = -1.0E9;
        var y0 = 1.0E9;
        var y1 = -1.0E9;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            toScreen($this, (i % 2 | 0) === 0 ? f[0] : f[2], i < 2 ? 1.2 : 0.5, i < 2 ? f[1] : f[3]);
            var tmp0 = x0;
            // Inline function 'kotlin.math.min' call
            var b = $this.pe_1[0];
            x0 = Math.min(tmp0, b);
            var tmp0_0 = x1;
            // Inline function 'kotlin.math.max' call
            var b_0 = $this.pe_1[0];
            x1 = Math.max(tmp0_0, b_0);
            var tmp0_1 = y0;
            // Inline function 'kotlin.math.min' call
            var b_1 = $this.pe_1[1];
            y0 = Math.min(tmp0_1, b_1);
            var tmp0_2 = y1;
            // Inline function 'kotlin.math.max' call
            var b_2 = $this.pe_1[1];
            y1 = Math.max(tmp0_2, b_2);
          }
           while (inductionVariable_0 <= 3);
        var tmp0_3 = (x1 - x0) / ($this.ac_1 - $this.yb_1);
        // Inline function 'kotlin.math.max' call
        var b_3 = (y1 - y0) / ($this.bc_1 - $this.zb_1);
        var k = Math.max(tmp0_3, b_3);
        d = d * (1 + (k - 1) * 0.85);
        var tmp_1 = 2 * d;
        // Inline function 'kotlin.math.tan' call
        var x_0 = 21.0 * 0.017453292 / 2;
        var unit = tmp_1 * Math.tan(x_0) / $this.oc_1;
        x = x + ((x0 + x1) / 2 - ($this.yb_1 + $this.ac_1) / 2) * unit;
        var tmp_2 = z;
        var tmp_3 = ((y0 + y1) / 2 - ($this.zb_1 + $this.bc_1) / 2) * unit;
        // Inline function 'kotlin.math.sin' call
        var x_1 = $this.rc_1;
        z = tmp_2 + tmp_3 / Math.sin(x_1);
      }
       while (inductionVariable < 24);
    $this.je_1 = x;
    $this.ke_1 = z;
    $this.le_1 = d;
    if ($this.oe_1) {
      $this.oe_1 = false;
      $this.ge_1 = x;
      $this.he_1 = z;
      $this.ie_1 = d;
    }
  }
  function fill_3($this, p) {
    var indexedObject = _get_all__e6589c($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      b.xu_1 = 0;
    }
    _get_one__e6e7e3($this).zu(0.0, 0.0, 0.0, 0.0);
    if (p instanceof Studio) {
      var _iterator__ex2g4s = p.cz_1.f();
      while (_iterator__ex2g4s.g()) {
        var t = _iterator__ex2g4s.h();
        var c = t.sz_1 < 0 ? 16777215 : t.sz_1 > 16777215 ? t.sz_1 & 16777215 : get_PAINT()[t.sz_1];
        getValue($this.tc_1, t.rz_1).zu(t.tz_1, t.uz_1, t.vz_1, t.wz_1, t.xz_1, t.yz_1, t.zz_1, 0.0, red(c), green(c), blue(c));
      }
    }
    if ($this.qc_1 < 0) {
      var _iterator__ex2g4s_0 = $this.wb_1.f();
      $l$loop: while (_iterator__ex2g4s_0.g()) {
        var q = _iterator__ex2g4s_0.h();
        if (!inside($this, q.mw_1, q.ow_1))
          continue $l$loop;
        var tmp;
        if (q.sw_1) {
          // Inline function 'kotlin.math.sin' call
          var x = $this.pc_1 * 1.4 + q.mw_1;
          tmp = 0.05 * Math.sin(x);
        } else {
          tmp = 0.0;
        }
        var sway = tmp;
        var tmp_0 = _get_prop__dc6mh4($this)[q.lw_1];
        var tmp_1 = q.nw_1 + sway;
        var tmp_2 = sway * 0.8;
        var tmp_3 = red(q.rw_1);
        var tmp_4 = green(q.rw_1);
        var tmp_5 = blue(q.rw_1);
        var tmp_6;
        if (q.lw_1 === 24) {
          // Inline function 'kotlin.math.sin' call
          var x_0 = $this.pc_1 * 11.0;
          var tmp_7 = 0.12 * Math.sin(x_0);
          // Inline function 'kotlin.math.sin' call
          var x_1 = $this.pc_1 * 23.0;
          tmp_6 = tmp_7 + 0.08 * Math.sin(x_1);
        } else {
          tmp_6 = 0.0;
        }
        tmp_0.zu(q.mw_1, tmp_1, q.ow_1, q.pw_1, q.qw_1, VOID, tmp_2, VOID, tmp_3, tmp_4, tmp_5, tmp_6);
        var f = get_FOOT()[q.lw_1] * q.qw_1;
        if (f > 0.0) {
          _get_blobs__jewp9h($this).zu(q.mw_1, q.nw_1, q.ow_1, 0.0, f, f, 0.34);
        }
      }
      var _iterator__ex2g4s_1 = $this.sd_1.f();
      while (_iterator__ex2g4s_1.g()) {
        var q_0 = _iterator__ex2g4s_1.h();
        var tmp_8;
        if (q_0.ww_1 === 16752714) {
          // Inline function 'kotlin.math.sin' call
          var x_2 = $this.pc_1 * 9.0;
          var tmp_9 = 1 + 0.1 * Math.sin(x_2);
          // Inline function 'kotlin.math.sin' call
          var x_3 = $this.pc_1 * 21.0;
          var tmp$ret$4 = Math.sin(x_3);
          tmp_8 = q_0.xw_1 * (tmp_9 + 0.06 * tmp$ret$4);
        } else {
          tmp_8 = q_0.xw_1;
        }
        var a = tmp_8;
        _get_pools__cqmejq($this).zu(q_0.tw_1, q_0.yw_1 + 0.03, q_0.uw_1, q_0.vw_1, red(q_0.ww_1), green(q_0.ww_1), blue(q_0.ww_1), a, 0.0, 6.0);
        if (q_0.vw_1 > 2.4 && q_0.vw_1 < 3.2) {
          _get_parts__cy9fyn($this).zu(q_0.tw_1, q_0.yw_1 + 2.25, q_0.uw_1 - 0.2, 0.95, 1.0, 0.87, 0.56, 0.55, 0.0, 5.0);
        }
      }
      air($this, p);
    }
    // Inline function 'kotlin.math.sin' call
    var x_4 = $this.pc_1 * 6.0;
    var pulse = 0.5 + 0.5 * Math.sin(x_4);
    var _iterator__ex2g4s_2 = p.a10().f();
    while (_iterator__ex2g4s_2.g()) {
      var b_0 = _iterator__ex2g4s_2.h();
      if (b_0.l10_1) {
        var c_0 = get_PAINT()[b_0.c10_1];
        if (b_0.d10_1) {
          _get_ship__ddnhxr($this).zu(b_0.e10_1, b_0.f10_1, b_0.g10_1, b_0.h10_1 + 3.141592653589793 / 2, b_0.k10_1, b_0.i10_1, b_0.j10_1, VOID, VOID, VOID, VOID, b_0.m10_1 * 0.5);
          _get_blobs__jewp9h($this).zu(b_0.e10_1, 0.0, b_0.g10_1, 0.0, 4.6 * b_0.k10_1, 1.2 * b_0.k10_1, 0.5);
        } else {
          _get_tug__e6hjkb($this).zu(b_0.e10_1, b_0.f10_1, b_0.g10_1, b_0.h10_1, b_0.k10_1, b_0.i10_1, b_0.j10_1, 0.0, red(c_0), green(c_0), blue(c_0), b_0.m10_1 * 0.6);
          _get_blobs__jewp9h($this).zu(b_0.e10_1, 0.0, b_0.g10_1, b_0.h10_1, 0.95 * b_0.k10_1, 2.0 * b_0.k10_1, 0.5);
          if ($this.ec_1) {
            Glyphs_instance.pv(_get_signs__bexdc5($this), 24 + b_0.c10_1 | 0, b_0.e10_1, 1.75 * b_0.k10_1, b_0.g10_1 - 0.85 * b_0.k10_1, 0.42 * b_0.k10_1);
          }
        }
      }
    }
    var _iterator__ex2g4s_3 = p.fk().f();
    while (_iterator__ex2g4s_3.g()) {
      var r = _iterator__ex2g4s_3.h();
      if (r.s11_1) {
        rope($this, r, pulse);
      }
    }
    var _iterator__ex2g4s_4 = p.a10().f();
    while (_iterator__ex2g4s_4.g()) {
      var b_1 = _iterator__ex2g4s_4.h();
      if (b_1.l10_1) {
        var inductionVariable_0 = b_1.z10_1.i();
        var last_0 = b_1.a11_1.i();
        if (inductionVariable_0 < last_0)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var s = b_1.a11_1.p(i);
            _get_spot__ddsqdl($this).zu(b_1.e10_1 + s[0] * b_1.k10_1, b_1.u12(s[0], s[1]), b_1.g10_1 + s[1] * b_1.k10_1, 0.0, s[2] * b_1.k10_1);
          }
           while (inductionVariable_0 < last_0);
      }
    }
    var _iterator__ex2g4s_5 = p.v12().f();
    while (_iterator__ex2g4s_5.g()) {
      var c_1 = _iterator__ex2g4s_5.h();
      if (c_1.c13_1 && c_1.a13_1 > 0.03) {
        coil($this, c_1);
      }
    }
    var knots = p instanceof KnotPlay ? p : null;
    if (!(knots == null)) {
      board($this, knots, pulse);
    }
    var _iterator__ex2g4s_6 = p.m13().f();
    while (_iterator__ex2g4s_6.g()) {
      var q_1 = _iterator__ex2g4s_6.h();
      if (q_1.u13_1 && q_1.t13_1 > 0.02) {
        peg($this, q_1, (knots == null ? null : knots.pm()) === true, pulse);
      }
    }
    if (p instanceof CargoPlay) {
      cargo($this, p, pulse);
    }
    $this.xb_1.tu(_get_parts__cy9fyn($this));
  }
  function part($this, x) {
    // Inline function 'kotlin.math.floor' call
    return x - Math.floor(x);
  }
  function pack_0($this, c) {
    return c & 16777215;
  }
  function piece($this, x0, y0, z0, x1, y1, z1, ax, ay, az, bx, by, bz, color, glow, r, phase) {
    return _get_cords__iw5qn8($this).ov(x0, y0, z0, phase, x1, y1, z1, r, pack_0($this, color), glow, ay, by, ax, az, bx, bz);
  }
  function rope($this, l, pulse) {
    var n = 36;
    var color = l.y11_1 ? 8226462 : get_PAINT()[l.g11_1];
    var tmp;
    var tmp_0 = $this.rb_1;
    var tmp0_safe_receiver = tmp_0 instanceof KnotPlay ? tmp_0 : null;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.pm()) === true) {
      tmp = 0.82;
    } else {
      tmp = 1.22;
    }
    var r = tmp * 0.135 * l.b12_1;
    if (r < 0.01)
      return Unit_instance;
    var phase = l.f12_1;
    var tmp_1;
    if ($this.kc_1 === l.f11_1) {
      var tmp_2 = $this.rb_1;
      tmp_1 = tmp_2 instanceof CargoPlay;
    } else {
      tmp_1 = false;
    }
    var hit = tmp_1;
    var glow = l.t11_1 + (hit ? 0.2 + 0.35 * pulse : $this.mc_1 ? 0.1 + 0.12 * pulse : 0.0);
    if (l.v11_1 > 0.5) {
      // Inline function 'kotlin.math.min' call
      var b = glow;
      glow = 10.0 + Math.min(1.0, b);
    }
    var ax = l.h11_1[1] - l.h11_1[0];
    var ay = l.i11_1[1] - l.i11_1[0];
    var az = l.j11_1[1] - l.j11_1[0];
    // Inline function 'kotlin.math.sqrt' call
    var x = ax * ax + ay * ay + az * az;
    // Inline function 'kotlin.math.max' call
    var b_0 = Math.sqrt(x);
    var k = 1 / Math.max(1.0E-4, b_0);
    ax = ax * k;
    ay = ay * k;
    az = az * k;
    var inductionVariable = 0;
    var last = n - 1 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = n - 1 | 0;
        // Inline function 'kotlin.math.min' call
        var b_1 = i + 2 | 0;
        var j = Math.min(tmp0, b_1);
        var bx = l.h11_1[j] - l.h11_1[i];
        var by = l.i11_1[j] - l.i11_1[i];
        var bz = l.j11_1[j] - l.j11_1[i];
        // Inline function 'kotlin.math.sqrt' call
        var x_0 = bx * bx + by * by + bz * bz;
        // Inline function 'kotlin.math.max' call
        var b_2 = Math.sqrt(x_0);
        k = 1 / Math.max(1.0E-4, b_2);
        bx = bx * k;
        by = by * k;
        bz = bz * k;
        var dx = l.h11_1[i + 1 | 0] - l.h11_1[i];
        var dy = l.i11_1[i + 1 | 0] - l.i11_1[i];
        var dz = l.j11_1[i + 1 | 0] - l.j11_1[i];
        // Inline function 'kotlin.math.sqrt' call
        var x_1 = dx * dx + dy * dy + dz * dz;
        var d = Math.sqrt(x_1);
        var tmp0_0 = l.e12_1[i];
        // Inline function 'kotlin.math.min' call
        var b_3 = l.e12_1[i + 1 | 0];
        var f = Math.min(tmp0_0, b_3);
        if (f > 0.02 && d > 0.002) {
          piece($this, l.h11_1[i], l.i11_1[i], l.j11_1[i], l.h11_1[i + 1 | 0], l.i11_1[i + 1 | 0], l.j11_1[i + 1 | 0], ax, ay, az, bx, by, bz, color, glow, r * f, phase);
        }
        phase = phase + d;
        ax = bx;
        ay = by;
        az = bz;
      }
       while (inductionVariable < last);
    var tmp_3;
    var tmp_4 = $this.rb_1;
    if (tmp_4 instanceof CargoPlay) {
      tmp_3 = true;
    } else {
      var tmp_5 = $this.rb_1;
      tmp_3 = tmp_5 instanceof Studio;
    }
    if (tmp_3) {
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 1)
        do {
          var e = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var i_0 = e === 0 ? 0 : n - 1 | 0;
          if (l.e12_1[i_0] > 0.5 && !l.r14()) {
            tip($this, l.h11_1[i_0], l.i11_1[i_0], l.j11_1[i_0], l.h11_1[e === 0 ? 1 : n - 2 | 0] - l.h11_1[i_0], l.j11_1[e === 0 ? 1 : n - 2 | 0] - l.j11_1[i_0], color, glow, r);
          }
        }
         while (inductionVariable_0 <= 1);
    }
    var m = l.x11_1;
    if (l.v11_1 > 0.5) {
      Glyphs_instance.pv(_get_signs__bexdc5($this), 15, l.h11_1[m], l.i11_1[m] + 0.45, l.j11_1[m], 0.36, VOID, VOID, -0.32);
      var tmp_6 = Glyphs_instance;
      var tmp_7 = _get_signs__bexdc5($this);
      // Inline function 'kotlin.math.max' call
      var b_4 = l.w11_1;
      var tmp$ret$8 = Math.max(1, b_4);
      tmp_6.rv(tmp_7, tmp$ret$8, l.h11_1[m] + 0.3, l.i11_1[m] + 0.45, l.j11_1[m], 0.4);
    } else {
      if (l.y11_1) {
        Glyphs_instance.pv(_get_signs__bexdc5($this), 10, l.h11_1[m], l.i11_1[m] + 0.35, l.j11_1[m], 0.42);
      } else {
        var tmp_8;
        if ($this.ec_1) {
          var tmp_9 = $this.rb_1;
          tmp_8 = tmp_9 instanceof CargoPlay;
        } else {
          tmp_8 = false;
        }
        if (tmp_8) {
          Glyphs_instance.pv(_get_signs__bexdc5($this), 24 + l.g11_1 | 0, l.h11_1[m], l.i11_1[m] + 0.3, l.j11_1[m], 0.3, VOID, 0.9);
        }
      }
    }
  }
  function tip($this, x, y, z, dx, dz, color, glow, r) {
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = dx * dx + dz * dz;
    // Inline function 'kotlin.math.max' call
    var b = Math.sqrt(x_0);
    var k = 0.2 / Math.max(1.0E-4, b);
    var a = dx * k;
    var b_0 = dz * k;
    piece($this, x - a * 0.25, y, z - b_0 * 0.25, x + a, y, z + b_0, a / 0.2, 0.0, b_0 / 0.2, a / 0.2, 0.0, b_0 / 0.2, blend($this, color, 16777215, 0.72), glow, r * 1.16, 0.0);
  }
  function blend($this, a, b, t) {
    return part_0($this, a, b, t, 16) | part_0($this, a, b, t, 8) | part_0($this, a, b, t, 0);
  }
  function part_0($this, a, b, t, s) {
    return numberToInt((a >> s & 255) * (1 - t) + (b >> s & 255) * t) << s;
  }
  function coil($this, c) {
    var s = c.i();
    var color = get_PAINT()[c.w12_1];
    var r = c.s14();
    var tmp0_safe_receiver = c.h13_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m10_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp1_safe_receiver * 0.4;
    }
    var tmp2_elvis_lhs = tmp;
    var glow = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
    var p = Companion_getInstance_29().u14_1;
    // Inline function 'kotlin.math.cos' call
    var x = c.d13_1;
    var cy = Math.cos(x);
    // Inline function 'kotlin.math.sin' call
    var x_0 = c.d13_1;
    var sy = Math.sin(x_0);
    var m = 28;
    var full = c.k13_1 * m;
    var phase = 0.0;
    var ax = 0.0;
    var ay = 0.0;
    var az = 0.0;
    var inductionVariable = 0;
    if (inductionVariable <= m)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.max' call
        var b = i - 1 | 0;
        var tmp$ret$4 = Math.max(0, b);
        var a = imul(3, tmp$ret$4);
        // Inline function 'kotlin.math.min' call
        var b_0 = i + 1 | 0;
        var tmp$ret$5 = Math.min(m, b_0);
        var b_1 = imul(3, tmp$ret$5);
        var x_1 = p[b_1] - p[a];
        var tmp_0 = (p[b_1 + 1 | 0] - p[a + 1 | 0]) * r;
        // Inline function 'kotlin.math.max' call
        var y = tmp_0 / Math.max(0.01, s);
        var z = p[b_1 + 2 | 0] - p[a + 2 | 0];
        // Inline function 'kotlin.math.sqrt' call
        var x_2 = x_1 * x_1 + y * y + z * z;
        // Inline function 'kotlin.math.max' call
        var b_2 = Math.sqrt(x_2);
        var k = 1 / Math.max(1.0E-5, b_2);
        x_1 = x_1 * k;
        y = y * k;
        z = z * k;
        var tx = x_1 * cy - z * sy;
        var tz = x_1 * sy + z * cy;
        if (i > 0) {
          // Inline function 'kotlin.math.min' call
          var b_3 = full - (i - 1 | 0);
          var f = Math.min(1.0, b_3);
          if (f <= 0.02)
            break $l$loop;
          var o = imul(3, i) - 3 | 0;
          var x0 = p[o] * s;
          var z0 = p[o + 2 | 0] * s;
          var x1 = mix(p[o], p[o + 3 | 0], f) * s;
          var z1 = mix(p[o + 2 | 0], p[o + 5 | 0], f) * s;
          var y0 = c.y12_1 + r + p[o + 1 | 0] * r;
          var y1 = c.y12_1 + r + mix(p[o + 1 | 0], p[o + 4 | 0], f) * r;
          piece($this, c.x12_1 + x0 * cy - z0 * sy, y0, c.z12_1 + x0 * sy + z0 * cy, c.x12_1 + x1 * cy - z1 * sy, y1, c.z12_1 + x1 * sy + z1 * cy, ax, ay, az, tx, y, tz, color, glow, r, phase);
          var u = x1 - x0;
          var v = z1 - z0;
          var tmp_1 = phase;
          // Inline function 'kotlin.math.sqrt' call
          var x_3 = u * u + v * v + (y1 - y0) * (y1 - y0);
          phase = tmp_1 + Math.sqrt(x_3);
        }
        ax = tx;
        ay = y;
        az = tz;
      }
       while (!(i === m));
    // Inline function 'kotlin.math.min' call
    var b_4 = c.k13_1 * 2.5;
    var g = Math.min(1.0, b_4);
    _get_blobs__jewp9h($this).zu(c.x12_1, c.y12_1 - 0.01, c.z12_1, 0.0, 0.4 * s, 0.4 * s, 0.3 * g);
    if ($this.ec_1 && !c.v14() && c.k13_1 >= 1.0) {
      Glyphs_instance.pv(_get_signs__bexdc5($this), 24 + c.w12_1 | 0, c.x12_1, c.y12_1 + 0.5, c.z12_1, 0.3 * s);
    }
  }
  function peg($this, q, net, pulse) {
    var c = get_PAINT()[q.o13_1];
    var hit = q.n13_1 === $this.kc_1;
    var glow = q.w13_1 + (hit ? 0.2 + 0.4 * pulse : 0.0);
    var s = q.t13_1;
    // Inline function 'kotlin.math.max' call
    var b = q.q13_1 - 0.5;
    var k = 1 / (1 + Math.max(0.0, b) * 1.4);
    (net ? _get_buoy__d4jfce($this) : _get_pins__dc0ux9($this)[$this.hc_1]).zu(q.p13_1, q.q13_1, q.r13_1, q.s13_1, s, q.y13_1 * 0.25, -q.a14_1, q.y13_1 * 0.55, red(c), green(c), blue(c), glow);
    _get_blobs__jewp9h($this).zu(q.p13_1, 0.5, q.r13_1, 0.0, 0.16 * s, 0.16 * s, 0.62 * k);
    if (q.g14_1) {
      _get_parts__cy9fyn($this).zu(q.p13_1, 0.5 + 0.03, q.r13_1, 0.42, 0.05, 0.06, 0.16, 0.28, 0.0, 5.0);
    }
    if ($this.ec_1) {
      Glyphs_instance.pv(_get_signs__bexdc5($this), 24 + q.o13_1 | 0, q.p13_1, q.q13_1 + 1.0 * s, q.r13_1, 0.3 * s);
    }
  }
  function board($this, p, pulse) {
    var inductionVariable = 0;
    var last = p.fg_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = p.jz(i);
        var z = p.kz(i);
        var open = p.cg_1.wk(i);
        var lock = p.bg_1.yj_1[i];
        var who = p.cg_1.eb_1[i];
        _get_hole__d7qaa3($this).zu(x, 0.5, z, 0.0, 1.0, VOID, VOID, VOID, VOID, VOID, VOID, !open ? -0.35 : p.xg_1[i] * 0.8);
        if (who >= 0 && p.bg_1.wj_1[who]) {
          _get_plate__csikjp($this).zu(x, 0.5, z, 0.0, 1.0);
        }
        if (!open) {
          if (lock === 255) {
            Glyphs_instance.pv(_get_signs__bexdc5($this), 11, x, 0.5 + 0.06, z, 0.46 + 0.03 * pulse, 10219660, VOID, VOID, VOID, true);
            if ($this.cc_1) {
              Glyphs_instance.pv(_get_signs__bexdc5($this), 14, x + 0.5, 0.5 + 0.1, z + 0.42, 0.24);
            }
          } else {
            Glyphs_instance.pv(_get_signs__bexdc5($this), 13, x, 0.5 + 0.3, z, 0.36, VOID, VOID, -0.24);
            var tmp = Glyphs_instance;
            var tmp_0 = _get_signs__bexdc5($this);
            // Inline function 'kotlin.math.max' call
            var b = lock - p.cg_1.gb_1 | 0;
            var tmp$ret$0 = Math.max(1, b);
            tmp.rv(tmp_0, tmp$ret$0, x + 0.3, 0.5 + 0.3, z, 0.4);
          }
        } else if (p.li_1 >= 0 && p.bg_1.oj_1.equals(Rule_UNTIE_getInstance()) && who < 0 && p.cg_1.gk(p.li_1, i)) {
          _get_parts__cy9fyn($this).zu(x, 0.5 + 0.05, z, 0.5 + 0.05 * pulse, 1.0, 1.0, 0.8, 0.5, 0.0, 4.0);
        }
      }
       while (inductionVariable < last);
    if (p.li_1 >= 0) {
      var g = p.mi_1;
      if (g >= 0) {
        var c = p.oi_1 ? 7139962 : 16777215;
        _get_parts__cy9fyn($this).zu(p.jz(g), 0.5 + 0.06, p.kz(g), 0.66 + 0.06 * pulse, red(c), green(c), blue(c), 1.0, 0.0, 4.0);
        if (p.oi_1) {
          _get_parts__cy9fyn($this).zu(p.jz(g), 0.5 + 0.05, p.kz(g), 0.9, red(c), green(c), blue(c), 0.7, 0.0, 5.0);
        }
      }
      var n = p.w14($this.we_1);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < n)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          Glyphs_instance.pv(_get_signs__bexdc5($this), 12, $this.we_1[imul(2, i_0)], 0.5 + 0.62, $this.we_1[imul(2, i_0) + 1 | 0], 0.2 + 0.02 * pulse, 16726862, 0.95);
        }
         while (inductionVariable_0 < n);
    }
    var tmp_1;
    var containsUpper = p.mg_1.i() - 1 | 0;
    var containsArg = $this.kc_1;
    if (0 <= containsArg ? containsArg <= containsUpper : false) {
      var containsUpper_0 = p.fg_1;
      var containsArg_0 = $this.lc_1;
      tmp_1 = 0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      var q = p.mg_1.p($this.kc_1);
      var t = part($this, $this.pc_1 * 0.55);
      var e = smooth_0((t - 0.15) / 0.55);
      var x_0 = mix(q.d14_1, p.jz($this.lc_1), e);
      var z_0 = mix(q.e14_1, p.kz($this.lc_1), e);
      var a = smooth_0(t / 0.1) * (1 - smooth_0((t - 0.85) / 0.15));
      Glyphs_instance.pv(_get_signs__bexdc5($this), 17, x_0, 0.5 + 0.9, z_0, 0.62, VOID, a, 0.3, -0.5);
      _get_parts__cy9fyn($this).zu(p.jz($this.lc_1), 0.5 + 0.06, p.kz($this.lc_1), 0.62 + 0.08 * pulse, 1.0, 0.88, 0.3, 1.0, 0.0, 4.0);
      _get_parts__cy9fyn($this).zu(p.jz($this.lc_1), 0.5 + 0.05, p.kz($this.lc_1), 0.8, 1.0, 0.88, 0.3, 0.5 * pulse, 0.0, 5.0);
    }
  }
  function cargo($this, p, pulse) {
    var inductionVariable = 0;
    var last = p.zl();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _get_hook__d7qcnc($this);
        var tmp_0 = p.x14(i);
        // Inline function 'kotlin.math.min' call
        var b = 6.6 / p.zl();
        var tmp$ret$0 = Math.min(1.0, b);
        tmp.zu(tmp_0, 0.5, 0.1, 0.0, tmp$ret$0);
      }
       while (inductionVariable < last);
    var containsUpper = p.of_1.i() - 1 | 0;
    var containsArg = $this.kc_1;
    if (0 <= containsArg ? containsArg <= containsUpper : false) {
      var r = p.of_1.p($this.kc_1);
      if (r.s11_1 && !r.r14()) {
        hand_0($this, r.h11_1[18], r.i11_1[18] + 0.2, r.j11_1[18]);
      }
    }
  }
  function hand_0($this, x, y, z) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.pc_1 * 4.2;
    // Inline function 'kotlin.math.abs' call
    var x_1 = Math.sin(x_0);
    var b = Math.abs(x_1);
    Glyphs_instance.pv(_get_signs__bexdc5($this), 17, x, y, z, 0.62, VOID, VOID, 0.3 + b * 0.15, -0.55 - b * 0.28);
  }
  function inside($this, x, z) {
    toScreen($this, x, 1.0, z);
    return $this.pe_1[0] > -0.2 * $this.nc_1 && $this.pe_1[0] < 1.2 * $this.nc_1 && $this.pe_1[1] > -0.12 * $this.oc_1 && $this.pe_1[1] < 1.2 * $this.oc_1;
  }
  function air($this, p) {
    var f = p.qz();
    var x0 = f[0] - 5.0;
    var wide = f[2] - f[0] + 10.0;
    var z0 = f[1] - 4.0;
    var deep = f[3] - f[1] + 10.0;
    var place = indexOf(get_LOOKS(), $this.sb_1);
    switch (place) {
      case 3:
        var inductionVariable = 0;
        if (inductionVariable < 80)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = part($this, i * 0.618034);
            var b = part($this, i * 0.754878);
            var c = part($this, i * 0.56984);
            var t = part($this, b + $this.pc_1 * (0.11 + 0.06 * a));
            var tmp = _get_parts__cy9fyn($this);
            var tmp_0 = x0 + part($this, a + $this.pc_1 * 0.008) * wide;
            // Inline function 'kotlin.math.sin' call
            var x = $this.pc_1 * 0.9 + i;
            var tmp_1 = tmp_0 + 0.5 * Math.sin(x);
            var tmp_2 = 8.0 * (1 - t);
            var tmp_3 = z0 + c * deep;
            var tmp_4 = 0.055 + 0.05 * b;
            // Inline function 'kotlin.math.min' call
            var b_0 = 8 * t;
            var tmp_5 = 0.92 * Math.min(1.0, b_0);
            // Inline function 'kotlin.math.min' call
            var b_1 = 8 * (1 - t);
            var tmp$ret$2 = Math.min(1.0, b_1);
            tmp.zu(tmp_1, tmp_2, tmp_3, tmp_4, 1.0, 1.0, 1.0, tmp_5 * tmp$ret$2, 0.0, 5.0);
          }
           while (inductionVariable < 80);
        break;
      case 2:
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 13)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_0 = part($this, i_0 * 0.618034);
            var b_2 = part($this, i_0 * 0.754878);
            var c_0 = part($this, i_0 * 0.56984);
            var t_0 = part($this, b_2 + $this.pc_1 * (0.075 + 0.03 * a_0));
            var q = get_LEAVES()[2][i_0 % 5 | 0];
            var tmp_6 = _get_parts__cy9fyn($this);
            var tmp_7 = x0 + part($this, a_0 + $this.pc_1 * 0.013) * wide;
            // Inline function 'kotlin.math.sin' call
            var x_0 = $this.pc_1 * 1.1 + i_0 * 2.0;
            var tmp_8 = tmp_7 + 0.9 * Math.sin(x_0);
            var tmp_9 = 7.0 * (1 - t_0) + 0.1;
            var tmp_10 = z0 + c_0 * deep;
            var tmp_11 = 0.15 + 0.05 * a_0;
            var tmp_12 = red(q);
            var tmp_13 = green(q);
            var tmp_14 = blue(q);
            // Inline function 'kotlin.math.min' call
            var b_3 = 10 * t_0;
            var tmp_15 = 0.95 * Math.min(1.0, b_3);
            // Inline function 'kotlin.math.min' call
            var b_4 = 6 * (1 - t_0);
            var tmp$ret$5 = Math.min(1.0, b_4);
            tmp_6.zu(tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15 * tmp$ret$5, $this.pc_1 * (0.7 + b_2) + i_0, 7.0, 0.0, $this.pc_1 * (1.6 + a_0) + i_0);
          }
           while (inductionVariable_0 < 13);
        break;
      case 4:
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 24)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a_1 = part($this, i_1 * 0.618034);
            var c_1 = part($this, i_1 * 0.56984);
            var side = (i_1 % 2 | 0) === 0 ? -1.0 : 1.0;
            var tmp_16 = (f[0] + f[2]) / 2 + side * ((f[2] - f[0]) * 0.36 + a_1 * 5.0);
            // Inline function 'kotlin.math.sin' call
            var x_1 = $this.pc_1 * 0.5 + i_1 * 1.7;
            var x_2 = tmp_16 + 0.8 * Math.sin(x_1);
            var z = (i_1 % 3 | 0) === 0 ? f[3] + a_1 * 5.0 : z0 + c_1 * deep;
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.pc_1 * 1.6 + i_1 * 2.4;
            var k = 0.5 + 0.5 * Math.sin(x_3);
            var tmp_17 = _get_parts__cy9fyn($this);
            // Inline function 'kotlin.math.sin' call
            var x_4 = $this.pc_1 * 0.7 + i_1;
            var tmp_18 = 0.8 + 0.5 * Math.sin(x_4);
            // Inline function 'kotlin.math.cos' call
            var x_5 = $this.pc_1 * 0.43 + i_1;
            var tmp$ret$9 = Math.cos(x_5);
            tmp_17.zu(x_2, tmp_18, z + 0.6 * tmp$ret$9, 0.17, 0.92, 1.0, 0.5, 0.85 * k * k, 0.0, 5.0);
          }
           while (inductionVariable_1 < 24);
        break;
      default:
        break;
    }
    if (!(place === 3)) {
      var inductionVariable_2 = 0;
      if (inductionVariable_2 < 22)
        $l$loop: do {
          var i_2 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var n = $this.pc_1 * 0.5 + i_2 * 0.37;
          // Inline function 'kotlin.math.floor' call
          var c_2 = Math.floor(n);
          var t_1 = n - c_2;
          var a_2 = part($this, c_2 * 0.618034 + i_2 * 0.754878);
          var b_5 = part($this, c_2 * 0.56984 + i_2 * 0.618034);
          var top = !((i_2 % 3 | 0) === 0);
          var z_0 = top ? f[1] - 6.0 + b_5 * 5.5 : $this.td_1 + 0.5 + b_5 * 6.0;
          if (!top && $this.td_1 > 1.0E8)
            continue $l$loop;
          var tmp_19 = _get_parts__cy9fyn($this);
          var tmp_20 = x0 + a_2 * wide;
          // Inline function 'kotlin.math.sin' call
          var x_6 = t_1 * 3.141592653589793;
          var tmp$ret$11 = Math.sin(x_6);
          tmp_19.zu(tmp_20, 0.05, z_0, 0.3 * tmp$ret$11, 1.0, 1.0, 1.0, place === 4 ? 0.5 : 0.85, 0.0, 3.0);
        }
         while (inductionVariable_2 < 22);
    }
    var inductionVariable_3 = 0;
    if (inductionVariable_3 <= 1)
      do {
        var i_3 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var a_3 = $this.pc_1 * (0.21 + i_3 * 0.05) + i_3 * 2.6;
        var rx = (f[2] - f[0]) * 0.42 + 2.0;
        var tmp_21 = (f[0] + f[2]) / 2;
        // Inline function 'kotlin.math.cos' call
        var x_7 = tmp_21 + Math.cos(a_3) * rx;
        var tmp_22 = f[1] - 0.8;
        // Inline function 'kotlin.math.sin' call
        var z_1 = tmp_22 + Math.sin(a_3) * 3.2 + i_3;
        var tmp_23 = _get_gull__d7abrx($this);
        // Inline function 'kotlin.math.sin' call
        var x_8 = $this.pc_1 * 0.6 + i_3;
        var tmp_24 = 5.2 + Math.sin(x_8);
        var tmp_25 = a_3 + 3.141592653589793 + i_3 * 0.0;
        // Inline function 'kotlin.math.sin' call
        var x_9 = $this.pc_1 * 5.0 + i_3 * 2.0;
        var tmp_26 = 0.35 * Math.sin(x_9);
        // Inline function 'kotlin.math.sin' call
        var x_10 = $this.pc_1 * 0.5 + i_3;
        // Inline function 'kotlin.math.max' call
        var b_6 = Math.sin(x_10);
        var tmp$ret$17 = Math.max(0.0, b_6);
        tmp_23.zu(x_7, tmp_24, z_1, tmp_25, 0.8, 0.0, tmp_26 * tmp$ret$17 + 0.18);
      }
       while (inductionVariable_3 <= 1);
  }
  function send($this) {
    var n = 0;
    var indexedObject = _get_all__e6589c($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      n = n + imul(b.xu_1, 16) | 0;
    }
    if (n > $this.wc_1.length)
      $this.wc_1 = new Float32Array(imul(n, 3) / 2 | 0);
    var o = 0;
    var indexedObject_0 = _get_all__e6589c($this);
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_0 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      b_0.yu_1 = imul(o, 4);
      var tmp0 = b_0.wu_1;
      var tmp2 = $this.wc_1;
      var tmp4 = o;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = imul(b_0.xu_1, 16);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, tmp2, tmp4, 0, endIndex);
      o = o + imul(b_0.xu_1, 16) | 0;
    }
    $this.ob_1.y14($this.wc_1, n);
  }
  function draw($this, b, s) {
    s = s === VOID ? b.uu_1 : s;
    if (b.xu_1 > 0 && !(s == null)) {
      $this.ob_1.z14(s.wv_1, s.vv_1, b.yu_1, b.xu_1);
    }
  }
  function squares($this, b) {
    if (b.xu_1 > 0) {
      $this.ob_1.a15($this.vc_1, b.yu_1, b.xu_1);
    }
  }
  function light($this, p) {
    $this.ob_1.b15(p.or('uVP'), $this.ce_1);
    $this.ob_1.b15(p.or('uSunVP'), $this.fe_1);
    $this.ob_1.c15(p.or('uEye'), $this.me_1[0], $this.me_1[1], $this.me_1[2]);
    $this.ob_1.c15(p.or('uL'), $this.ne_1[0], $this.ne_1[1], $this.ne_1[2]);
    $this.ob_1.c15(p.or('uSunC'), red($this.sb_1.uy_1) * 1.02, green($this.sb_1.uy_1) * 1.02, blue($this.sb_1.uy_1) * 1.02);
    $this.ob_1.c15(p.or('uSky'), red($this.sb_1.ty_1) * 0.72, green($this.sb_1.ty_1) * 0.72, blue($this.sb_1.ty_1) * 0.72);
    $this.ob_1.c15(p.or('uEarth'), red($this.sb_1.vy_1) * 0.62, green($this.sb_1.vy_1) * 0.62, blue($this.sb_1.vy_1) * 0.62);
    $this.ob_1.d15(p.or('uTexel'), 1.3 / $this.zd_1, 1.3 / $this.zd_1, 9.0E-4, 0.0);
    $this.ob_1.e15(p.or('uShadow'), 0);
    $this.ob_1.f15(p.or('uAlpha'), 1.0);
  }
  function draw_0($this, p) {
    var f = p.qz();
    var mx = (f[0] + f[2]) / 2;
    var mz = (f[1] + f[3]) / 2;
    var tmp0 = (f[2] - f[0]) * 0.5 + 4.0;
    // Inline function 'kotlin.math.max' call
    var b = (f[3] - f[1]) * 0.5 + 3.5;
    var reach = Math.max(tmp0, b);
    var tmp0_0 = (f[2] - f[0]) * 0.5 + 4.0;
    var tmp = $this.ie_1;
    // Inline function 'kotlin.math.tan' call
    var x = 21.0 * 0.017453292 / 2;
    // Inline function 'kotlin.math.min' call
    var b_0 = tmp * Math.tan(x) * $this.nc_1 / $this.oc_1 + 3.0;
    // Inline function 'kotlin.math.max' call
    var b_1 = Math.min(22.0, b_0);
    var wide = Math.max(tmp0_0, b_1);
    M4_instance.iw($this.de_1, mx + $this.ne_1[0] * 40, $this.ne_1[1] * 40, mz + $this.ne_1[2] * 40, mx, 0.0, mz, 0.0, 0.0, -1.0);
    M4_instance.kw($this.ee_1, -wide, wide, -reach, reach, 5.0, 85.0);
    M4_instance.hw($this.fe_1, $this.ee_1, $this.de_1);
    $this.ob_1.g15();
    $this.ob_1.h15(true, true, Blend_NONE_getInstance(), Cull_FRONT_getInstance());
    _get_bodyShadow__pqk0vd($this).ew();
    $this.ob_1.b15(_get_bodyShadow__pqk0vd($this).or('uSunVP'), $this.fe_1);
    var indexedObject = _get_opaque__gufa4q($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b_2 = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      draw($this, b_2, b_2.vu_1);
    }
    if ($this.qc_1 < 0) {
      var _iterator__ex2g4s = $this.vb_1.f();
      while (_iterator__ex2g4s.g()) {
        var g = _iterator__ex2g4s.h();
        draw($this, _get_one__e6e7e3($this), g);
      }
    }
    $this.ob_1.h15(true, true, Blend_NONE_getInstance(), Cull_NONE_getInstance());
    _get_cordShadow__xbedcj($this).ew();
    $this.ob_1.b15(_get_cordShadow__xbedcj($this).or('uSunVP'), $this.fe_1);
    draw($this, _get_cords__iw5qn8($this), _get_cords__iw5qn8($this).vu_1);
    var s = $this.xb_1.ju_1;
    var tmp_0 = $this.ge_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.pc_1 * 71.0;
    var tmp_1 = tmp_0 + s * Math.sin(x_0);
    var tmp_2 = $this.he_1;
    // Inline function 'kotlin.math.cos' call
    var x_1 = $this.pc_1 * 57.0;
    var tmp$ret$5 = Math.cos(x_1);
    place_0($this, tmp_1, tmp_2 + s * tmp$ret$5, $this.ie_1);
    var far = $this.qc_1 >= 0 ? $this.qc_1 : $this.sb_1.wy_1;
    var sr = red(far);
    var sg = green(far);
    var sb = blue(far);
    $this.ob_1.i15($this.nc_1, $this.oc_1, sr, sg, sb);
    $this.ob_1.j15();
    $this.ob_1.h15(false, false, Blend_NONE_getInstance(), Cull_NONE_getInstance());
    _get_paint__cyfb9p($this).ew();
    light($this, _get_paint__cyfb9p($this));
    $this.ob_1.f15(_get_paint__cyfb9p($this).or('uBelt'), $this.pc_1 % 628.3185);
    $this.ob_1.c15(_get_paint__cyfb9p($this).or('uFog'), sr * sr, sg * sg, sb * sb);
    $this.ob_1.f15(_get_paint__cyfb9p($this).or('uFull'), 0.6);
    var tmp_3 = _get_paint__cyfb9p($this).or('uFade');
    // Inline function 'kotlin.math.max' call
    var a = (f[2] - f[0]) / 2 + 3.0;
    var tmp$ret$6 = Math.max(a, 46.0);
    $this.ob_1.d15(tmp_3, mx, mz, tmp$ret$6, (f[3] - f[1]) / 2 + 14.0);
    if ($this.qc_1 < 0) {
      var _iterator__ex2g4s_0 = $this.ub_1.f();
      while (_iterator__ex2g4s_0.g()) {
        var g_0 = _iterator__ex2g4s_0.h();
        $this.ob_1.k15(g_0.wv_1, g_0.vv_1);
      }
    }
    $this.ob_1.h15(true, true, Blend_NONE_getInstance(), Cull_BACK_getInstance());
    _get_body__d4fd9l($this).ew();
    light($this, _get_body__d4fd9l($this));
    if ($this.qc_1 < 0) {
      var _iterator__ex2g4s_1 = $this.vb_1.f();
      while (_iterator__ex2g4s_1.g()) {
        var g_1 = _iterator__ex2g4s_1.h();
        draw($this, _get_one__e6e7e3($this), g_1);
      }
    }
    $this.ob_1.h15(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_blob__d4dnwu($this).ew();
    $this.ob_1.b15(_get_blob__d4dnwu($this).or('uVP'), $this.ce_1);
    if ($this.qc_1 < 0) {
      squares($this, _get_blobs__jewp9h($this));
    }
    var rx = $this.ae_1[0];
    var ry = $this.ae_1[4];
    var rz = $this.ae_1[8];
    var ux = $this.ae_1[1];
    var uy = $this.ae_1[5];
    var uz = $this.ae_1[9];
    if ($this.qc_1 < 0 && _get_pools__cqmejq($this).xu_1 > 0) {
      _get_part__dbvu0o($this).ew();
      $this.ob_1.b15(_get_part__dbvu0o($this).or('uVP'), $this.ce_1);
      $this.ob_1.c15(_get_part__dbvu0o($this).or('uRight'), rx, ry, rz);
      $this.ob_1.c15(_get_part__dbvu0o($this).or('uUp'), ux, uy, uz);
      $this.ob_1.c15(_get_part__dbvu0o($this).or('uLv'), -0.55, 0.75, 0.36);
      squares($this, _get_pools__cqmejq($this));
    }
    $this.ob_1.h15(true, true, Blend_NONE_getInstance(), Cull_BACK_getInstance());
    _get_body__d4fd9l($this).ew();
    var indexedObject_0 = _get_opaque__gufa4q($this);
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_3 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (!(b_3 === _get_gull__d7abrx($this))) {
        draw($this, b_3);
      }
    }
    _get_cord__d4zfql($this).ew();
    light($this, _get_cord__d4zfql($this));
    $this.ob_1.f15(_get_cord__d4zfql($this).or('uWeave'), $this.gc_1);
    draw($this, _get_cords__iw5qn8($this));
    $this.ob_1.h15(true, true, Blend_NONE_getInstance(), Cull_NONE_getInstance());
    _get_body__d4fd9l($this).ew();
    draw($this, _get_gull__d7abrx($this));
    $this.ob_1.h15(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_part__dbvu0o($this).ew();
    $this.ob_1.b15(_get_part__dbvu0o($this).or('uVP'), $this.ce_1);
    $this.ob_1.c15(_get_part__dbvu0o($this).or('uRight'), rx, ry, rz);
    $this.ob_1.c15(_get_part__dbvu0o($this).or('uUp'), ux, uy, uz);
    $this.ob_1.c15(_get_part__dbvu0o($this).or('uLv'), -0.55, 0.75, 0.36);
    squares($this, _get_parts__cy9fyn($this));
    $this.ob_1.h15(true, false, Blend_PREMULTIPLIED_getInstance(), Cull_NONE_getInstance());
    _get_glyph__h1hxaz($this).ew();
    $this.ob_1.b15(_get_glyph__h1hxaz($this).or('uVP'), $this.ce_1);
    $this.ob_1.c15(_get_glyph__h1hxaz($this).or('uRight'), rx, ry, rz);
    $this.ob_1.c15(_get_glyph__h1hxaz($this).or('uUp'), ux, uy, uz);
    $this.ob_1.l15();
    $this.ob_1.e15(_get_glyph__h1hxaz($this).or('uTex'), 0);
    squares($this, _get_signs__bexdc5($this));
  }
  function Companion_17() {
    this.m15_1 = 0.017453292;
    this.n15_1 = 1.0995574;
    this.o15_1 = 21.0;
  }
  var Companion_instance_17;
  function Companion_getInstance_17() {
    return Companion_instance_17;
  }
  function create$solid(this$0, n) {
    // Inline function 'kotlin.let' call
    var it = Companion_instance_16.tv(this$0.ob_1, this$0.pb_1(n));
    return new Batch(it, it);
  }
  function Scene(gpu, mesh, tick) {
    this.ob_1 = gpu;
    this.pb_1 = mesh;
    this.qb_1 = tick;
    this.rb_1 = null;
    this.sb_1 = get_LOOKS()[0];
    this.tb_1 = false;
    this.ub_1 = emptyList();
    this.vb_1 = emptyList();
    this.wb_1 = emptyList();
    this.xb_1 = new Fx();
    this.yb_1 = 0.0;
    this.zb_1 = 0.0;
    this.ac_1 = 1.0;
    this.bc_1 = 1.0;
    this.cc_1 = true;
    this.dc_1 = false;
    this.ec_1 = false;
    this.fc_1 = false;
    this.gc_1 = 0;
    this.hc_1 = 0;
    this.ic_1 = -1;
    this.jc_1 = 0;
    this.kc_1 = -1;
    this.lc_1 = -1;
    this.mc_1 = false;
    this.nc_1 = 1;
    this.oc_1 = 1;
    this.pc_1 = 0.0;
    this.qc_1 = -1;
    this.rc_1 = 1.0995574;
    this.sc_1 = 0.0;
    this.tc_1 = HashMap_init_$Create$();
    this.uc_1 = false;
    this.vc_1 = 0;
    this.wc_1 = new Float32Array(32768);
    this.sd_1 = emptyList();
    this.td_1 = 1.0E9;
    this.zd_1 = 2048;
    this.ae_1 = new Float32Array(16);
    this.be_1 = new Float32Array(16);
    this.ce_1 = new Float32Array(16);
    this.de_1 = new Float32Array(16);
    this.ee_1 = new Float32Array(16);
    this.fe_1 = new Float32Array(16);
    this.ge_1 = 0.0;
    this.he_1 = 0.0;
    this.ie_1 = 60.0;
    this.je_1 = 0.0;
    this.ke_1 = 0.0;
    this.le_1 = 60.0;
    this.me_1 = new Float32Array(3);
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = new Float32Array(3);
    // Inline function 'kotlin.math.sqrt' call
    var x = 0.55 * 0.55 + 1.15 * 1.15 + 0.4 * 0.4;
    var l = Math.sqrt(x);
    this_0[0] = -0.55 / l;
    this_0[1] = 1.15 / l;
    this_0[2] = 0.4 / l;
    tmp.ne_1 = this_0;
    this.oe_1 = true;
    this.pe_1 = new Float32Array(4);
    this.qe_1 = 1 / 60.0;
    this.re_1 = new Float32Array(300);
    this.se_1 = 0;
    this.te_1 = 0.0;
    this.ue_1 = new Float32Array(4);
    this.ve_1 = null;
    this.we_1 = new Float32Array(64);
  }
  protoOf(Scene).p15 = function (v) {
    if (!(this.dc_1 === v)) {
      this.dc_1 = v;
      aim(this);
    }
  };
  protoOf(Scene).dn = function (v) {
    if (!(this.ic_1 === v)) {
      this.ic_1 = v;
      var tmp = this;
      var tmp_0 = get_LOOKS();
      var tmp0 = v < 0 ? this.jc_1 : v;
      // Inline function 'kotlin.mod' call
      var other = get_LOOKS().length;
      var r = tmp0 % other | 0;
      tmp.sb_1 = tmp_0[r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0];
      this.tb_1 = true;
    }
  };
  protoOf(Scene).q15 = function (degrees) {
    this.rc_1 = degrees * 0.017453292;
    aim(this);
  };
  protoOf(Scene).r15 = function (x, z, d, degrees) {
    this.rc_1 = degrees * 0.017453292;
    this.ge_1 = x;
    this.he_1 = z;
    this.ie_1 = d;
    this.je_1 = x;
    this.ke_1 = z;
    this.le_1 = d;
    this.uc_1 = true;
  };
  protoOf(Scene).s15 = function (p, x, y, z, d, degrees, back) {
    if (!(this.rb_1 === p)) {
      this.t15(p, 0);
      this.tb_1 = back < 0;
    }
    this.qc_1 = back;
    this.rc_1 = degrees * 0.017453292;
    this.sc_1 = y;
    this.ge_1 = x;
    this.he_1 = z;
    this.ie_1 = d;
    this.je_1 = x;
    this.ke_1 = z;
    this.le_1 = d;
    this.uc_1 = true;
    var _iterator__ex2g4s = p.cz_1.f();
    while (_iterator__ex2g4s.g()) {
      var t = _iterator__ex2g4s.h();
      var tmp0 = this.tc_1;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      var key = t.rz_1;
      if (!(isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).n1(key)) {
        var s = Companion_instance_16.tv(this.ob_1, this.pb_1(t.rz_1));
        var b = new Batch(s, s);
        var tmp0_0 = this.tc_1;
        // Inline function 'kotlin.collections.set' call
        var key_0 = t.rz_1;
        tmp0_0.j3(key_0, b);
        var tmp = this;
        // Inline function 'kotlin.collections.plus' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$4 = _get_all__e6589c(this);
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$5 = [b];
        tmp.xd_1 = tmp$ret$4.concat(tmp$ret$5);
        var tmp_0 = this;
        // Inline function 'kotlin.collections.plus' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$9 = _get_opaque__gufa4q(this);
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$10 = [b];
        tmp_0.yd_1 = tmp$ret$9.concat(tmp$ret$10);
      }
    }
  };
  protoOf(Scene).xe = function (p, theme, cut) {
    this.qc_1 = -1;
    this.uc_1 = false;
    this.rc_1 = 1.0995574;
    this.sc_1 = 0.0;
    this.rb_1 = p;
    this.jc_1 = theme;
    var tmp = this;
    var tmp_0 = get_LOOKS();
    var tmp0 = this.ic_1 < 0 ? theme : this.ic_1;
    // Inline function 'kotlin.mod' call
    var other = get_LOOKS().length;
    var r = tmp0 % other | 0;
    tmp.sb_1 = tmp_0[r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0];
    this.tb_1 = true;
    this.xb_1.r3();
    this.kc_1 = -1;
    this.lc_1 = -1;
    this.mc_1 = false;
    aim(this);
    if (cut) {
      this.ge_1 = this.je_1;
      this.he_1 = this.ke_1;
      this.ie_1 = this.le_1 * 1.09;
    }
  };
  protoOf(Scene).t15 = function (p, theme, cut, $super) {
    cut = cut === VOID ? true : cut;
    var tmp;
    if ($super === VOID) {
      this.xe(p, theme, cut);
      tmp = Unit_instance;
    } else {
      tmp = $super.xe.call(this, p, theme, cut);
    }
    return tmp;
  };
  protoOf(Scene).u15 = function () {
    this.oe_1 = true;
  };
  protoOf(Scene).om = function () {
    this.xb_1.ku_1 = 1.6;
  };
  protoOf(Scene).ho = function () {
    this.tb_1 = true;
  };
  protoOf(Scene).v15 = function (l, t, r, b) {
    if (l === this.yb_1 && t === this.zb_1 && r === this.ac_1 && b === this.bc_1)
      return Unit_instance;
    this.yb_1 = l;
    this.zb_1 = t;
    this.ac_1 = r;
    this.bc_1 = b;
    aim(this);
  };
  protoOf(Scene).w15 = function () {
    this.xc_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nout vec3 vN; out vec3 vC; out vec3 vW; out vec4 vM; out vec3 vS; flat out float vF;\nvoid main(){ vec3 p=aPos, n=aNor.xyz; turn(p,n); vF=floor(aMat.y*255.+.5);\n  vN=n; vW=p; vec3 c=mix(aCol.rgb, i2.rgb, aCol.a); vC=c*c; vM=vec4(aMat.x, aMat.z, aMat.w+max(i2.w,0.), min(i2.w,0.)); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nflat in float vF;\nfloat hh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\nvec3 planks(vec3 c, vec3 w, float up){\n  if(vF<8.5||vF>9.5||up<.6) return c; const float P=.5; float row=floor(w.z/P), f=fract(w.z/P), r=hh(vec2(row,3.)), x=w.x+r*7., k=floor(x/3.4), g=fract(x/3.4), t=hh(vec2(row,k));\n  float aw=fwidth(w.z/P)*1.1, ax=fwidth(x/3.4)*1.1; float gap=smoothstep(.0,.035+aw,f)*smoothstep(1.,.965-aw,f), joint=smoothstep(0.,.007+ax,g)*smoothstep(1.,.993-ax,g);\n  float grain=.5+.5*sin(w.z*46.+sin(w.x*1.9+t*30.)*2.2+t*9.); c*=(.88+.22*t)*(1.-.07*grain*smoothstep(.5,.05,fwidth(w.z*8.)));\n  vec2 n=vec2(min(g,1.-g)*3.4-.13, abs(f-.5)*P-.13); c*=1.-.45*smoothstep(.034,.018,length(n)); return c*mix(.42,1.,gap)*mix(.5,1.,joint); }\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nuniform vec3 uEye, uL, uSunC, uSky, uEarth; uniform float uAlpha;\nvoid main(){ vec3 N=normalize(vN), base=planks(vC,vW,N.y);\n  vec3 V=normalize(uEye-vW); float ao=vM.x, gloss=vM.y, nl=dot(N,uL);\n  float sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.; float d=clamp(nl*.88+.12,0.,1.)*mix(sh,1.,.0);\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.85+.15*ao*ao);\n  vec3 c=base*(amb+uSunC*d*mix(1.,ao,.35)); \n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(10.,120.,gloss)); c+=uSunC*sp*gloss*gloss*.55*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=uSky*f*(.05+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); float g=gloss*gloss*ao; c+=g*(uSky*.16*smoothstep(-.1,.9,R.y)+uSunC*.42*smoothstep(.09,.03,abs(dot(R.xz,vec2(.83,.56))-.34))*step(.1,R.y));\n  c+=base*vM.z*.9; c*=1.+vM.w; o=vec4(sqrt(c/(1.+max(c-.75,0.)*.55)),uAlpha);\n}\n');
    this.yc_1 = new Program(this.ob_1, '#version 300 es\n\nuniform mat4 uVP; uniform mat4 uSunVP;\nlayout(location=0) in vec3 aPos; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nvoid bend(out vec3 p, out vec3 n, out vec3 T, out float l){ float t=aPos.z, u=1.-t, L=distance(i0.xyz,i1.xyz); vec3 a=vec3(i3.x,i2.z,i3.y)*L, b=vec3(i3.z,i2.w,i3.w)*L, d=i1.xyz-i0.xyz;\n  p=i0.xyz*(1.+2.*t)*u*u+a*t*u*u+i1.xyz*t*t*(3.-2.*t)-b*t*t*u; T=normalize(d*6.*t*u+a*(1.-4.*t+3.*t*t)+b*(3.*t*t-2.*t)); l=i0.w+t*L;\n  vec3 S=normalize(cross(T,abs(T.y)<.97?vec3(0.,1.,0.):vec3(1.,0.,0.))), U=cross(S,T); n=S*aPos.x+U*aPos.y; p+=n*i1.w; }\nconst float LAY=3.1; float laid(float q){ float s=sin(q*2.0944); return .48*cos(q*2.0944)+sqrt(max(.2704-.2304*s*s,0.)); }\nuniform float uWeave;\nout vec3 vN; out vec3 vC; out vec3 vW; out vec3 vS; out vec3 vT; out vec2 vR; out vec4 vL;\nvoid main(){ vec3 p,n,T; float l; bend(p,n,T,l); if(uWeave<.5||uWeave>1.5&&uWeave<2.5) p+=n*i1.w*(.04-.22*(1.-laid(fract(atan(aPos.y,aPos.x)*.4774648+l/max(i1.w,.02)*.135*LAY)-.5))); vN=n; vT=T; vW=p; vR=aPos.xy; float k=i2.x, r=floor(k/65536.), g=floor((k-r*65536.)/256.), b=k-r*65536.-g*256.; vec3 c=vec3(r,g,b)/255.; vC=c*c; vL=vec4(l,i2.y,i1.w,0.); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\nconst float LAY=3.1; float laid(float q){ float s=sin(q*2.0944); return .48*cos(q*2.0944)+sqrt(max(.2704-.2304*s*s,0.)); }\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec3 vS; in vec3 vT; in vec2 vR; in vec4 vL; out vec4 o; uniform vec3 uEye, uL, uSunC, uSky, uEarth; uniform float uWeave;\nvoid main(){ vec3 N=normalize(vN), T=normalize(vT), C=cross(N,T), V=normalize(uEye-vW), base=vC; float a=atan(vR.y,vR.x)/6.2831853, l=vL.x/max(vL.z,.02)*.135, groove=1., gloss=.34, soft=1.; bool ice=vL.y>5.; float glow=ice?vL.y-10.:vL.y;\n  float fw=clamp(fwidth(l)*3.2,0.,1.);\n  if(uWeave<.5||uWeave>1.5&&uWeave<2.5){ float u=a*3.+l*LAY, q=fract(u)-.5, f=q*2.0944, r=laid(q); vec2 m=vec2(r*cos(f)-.48,r*sin(f))/.52; vec3 S=normalize(T-C*.2827*LAY), n=N*(m.x*cos(f)+m.y*sin(f))+C*(m.y*cos(f)-m.x*sin(f)); n=normalize(n-S*dot(n,S)); N=normalize(mix(N,n,.62-.4*fw));\n    groove=mix(smoothstep(.53,.86,r),.8,fw*.6); base*=mix(base*.4+.6,vec3(1.),groove); base*=1.-.07*(1.-fw)*(.5+.5*sin((q*4.-l*9.)*6.2831853)); gloss=.44;\n    if(uWeave>1.5){ float id=mod(floor(u),3.); base=mix(base,vec3(.98,.96,.92),id<.5?.86:0.); } }\n  else if(uWeave<1.5){ float u=a*4.+l*2.7, v=a*4.-l*2.7; vec2 f=fract(vec2(u,v))-.5; float k=mod(floor(u)+floor(v),2.); vec3 g=k<.5?normalize(C*3.+T*2.7):normalize(C*3.-T*2.7); float q=k<.5?f.x:f.y; N=normalize(N+g*q*1.35*(1.-fw*.7)); float m=max(abs(f.x),abs(f.y)); groove=mix(smoothstep(.53,.3,m),.84,fw*.6); base*=k<.5?1.:.93; }\n  else { gloss=.86; float s=smoothstep(.04,.02,abs(abs(a-.25)-.075)); base=mix(base,min(base*1.5+.12,vec3(1.)),s); }\n  if(ice){ base=mix(base,vec3(.62,.86,1.),.62); gloss=.95; groove=mix(groove,1.,.6); }\n  float nl=dot(N,uL), sh=nl>0.?sun(vS+vec3(0.,0.,-.0014)):1., d=clamp(nl*.85+.15,0.,1.)*sh, up=N.y*.5+.5; vec3 amb=mix(uEarth,uSky,up)*(.55+.45*up);\n  vec3 c=base*(amb+uSunC*d*1.06)*mix(.62,1.,groove); vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(12.,110.,gloss)); c+=uSunC*sp*gloss*gloss*.6*sh; float e=pow(1.-max(dot(normalize(vN),V),0.),3.); c+=uSky*e*(.06+.28*gloss); float x=abs(dot(normalize(vN),normalize(cross(T,V)))); c*=1.-.30*smoothstep(.45,.82,x); c=mix(c,vC*vC*.10+vC*.035,smoothstep(-.6,.6,(x-.83)/max(fwidth(x),.02)));\n  c+=base*max(glow,0.)*1.1+vec3(max(glow,0.)*.10); o=vec4(sqrt(c/(1.+max(c-.75,0.)*.55)),1.); }\n');
    this.zc_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nvoid main(){ vec3 p=aPos, n=aNor.xyz; turn(p,n); gl_Position=uSunVP*vec4(p,1.); }\n', '#version 300 es\nprecision mediump float; void main(){}');
    this.ad_1 = new Program(this.ob_1, '#version 300 es\n\nuniform mat4 uVP; uniform mat4 uSunVP;\nlayout(location=0) in vec3 aPos; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nvoid bend(out vec3 p, out vec3 n, out vec3 T, out float l){ float t=aPos.z, u=1.-t, L=distance(i0.xyz,i1.xyz); vec3 a=vec3(i3.x,i2.z,i3.y)*L, b=vec3(i3.z,i2.w,i3.w)*L, d=i1.xyz-i0.xyz;\n  p=i0.xyz*(1.+2.*t)*u*u+a*t*u*u+i1.xyz*t*t*(3.-2.*t)-b*t*t*u; T=normalize(d*6.*t*u+a*(1.-4.*t+3.*t*t)+b*(3.*t*t-2.*t)); l=i0.w+t*L;\n  vec3 S=normalize(cross(T,abs(T.y)<.97?vec3(0.,1.,0.):vec3(1.,0.,0.))), U=cross(S,T); n=S*aPos.x+U*aPos.y; p+=n*i1.w; }\nvoid main(){ vec3 p,n,T; float l; bend(p,n,T,l); gl_Position=uSunVP*vec4(p,1.); }', '#version 300 es\nprecision mediump float; void main(){}');
    this.bd_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nuniform mat4 uVP; uniform mat4 uSunVP; uniform float uBelt; out vec3 vC; out vec3 vS; out vec3 vW; out vec2 vB;\nvoid main(){ vec3 c=aCol.rgb; vC=c*c; vB=vec2(aCol.a, aMat.x); vW=aPos; vec4 s=uSunVP*vec4(aPos,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(aPos,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vC; in vec3 vS; in vec3 vW; in vec2 vB; out vec4 o; uniform vec3 uSunC, uSky; uniform float uBelt; uniform vec3 uFog; uniform vec4 uFade; uniform float uFull;\nfloat h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\nvoid main(){ float s=sun(vS+vec3(0.,0.,.0004)); vec3 c=vC;\n  if(vB.x>.5){ vec2 p=vW.xz*.62; float t=uBelt; vec2 q=p+vec2(sin(p.y*1.3+t*.7),cos(p.x*1.1-t*.55))*.55; float a=sin(q.x*2.1+t*.5)+sin(q.y*2.6-t*.6)+sin((q.x+q.y)*1.7+t*.4), b=sin(q.x*3.7-t*.8+2.)+sin(q.y*3.1+t*.7)+sin((q.x-q.y)*2.6);\n    float n=smoothstep(.34,.02,abs(a+b*.45)); c*=1.+.10*sin(p.y*.8+p.x*.3+t*.3); c=mix(c,min(c*1.5+.05,vec3(1.)),n*.55*vB.y); s=mix(1.,s,.72); }\n  else c*=.985+.03*h(floor(vW.xz*7.));\n  c*=uSky*.55+uSunC*.66*s; \n  vec2 e=max(abs(vW.xz-uFade.xy)-uFade.zw,0.); c=mix(c,uFog,clamp(length(e)*.028,0.,uFull)); o=vec4(sqrt(c),1.); }\n');
    this.cd_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; uniform mat4 uVP; out vec2 vP; flat out vec3 vH;\nvoid main(){ vec2 h=i1.xy+.55; vP=aQ*h; vH=i1.xyz; float c=cos(i0.w), s=sin(i0.w); vec2 q=vec2(vP.x*c-vP.y*s, vP.x*s+vP.y*c); gl_Position=uVP*vec4(i0.x+q.x, i0.y+.018, i0.z+q.y, 1.); }\n', '#version 300 es\nprecision mediump float; in vec2 vP; flat in vec3 vH; out vec4 o;\nvoid main(){ vec2 q=abs(vP)-vH.xy+.2; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.2; float a=1.-smoothstep(-.25,.5,d); o=vec4(.05,.06,.16,a*a*vH.z); }\n');
    this.dd_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vP; out vec4 vC; flat out vec3 vK;\nvoid main(){ float c=cos(i2.x), s=sin(i2.x); vec2 q=aQ; vP=q; if(i2.y==2.) q.y*=cos(i2.w); if(i2.y==7.) q.x*=.3+.7*abs(cos(i2.w)); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*i0.w; vC=i1; vK=vec3(i2.y,i2.z,i2.w); vec3 r=uRight, u=uUp; if(i2.y==4.||i2.y==6.){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } gl_Position=uVP*vec4(i0.xyz+r*q.x+u*q.y,1.); }\n', '#version 300 es\nprecision highp float; in vec2 vP; in vec4 vC; flat in vec3 vK; out vec4 o; uniform vec3 uLv;\nfloat star(vec2 p){ p.x=abs(p.x); const vec2 a=vec2(.809,-.588), b=vec2(-.809,-.588); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=.92; vec2 k=.46*vec2(.588,.809)-vec2(0.,1.)*.0; vec2 ba=vec2(.5878*.42,-.92+.42*.8090); float t=clamp(dot(p,ba)/dot(ba,ba),0.,1.); return length(p-ba*t)*sign(p.y*ba.x-p.x*ba.y); }\nvoid main(){ float r=length(vP), k=vK.x; vec3 c=vC.rgb; float a=0.;\n  if(k<.5){ if(r>1.) discard; float w=.035*sin(vP.x*5.+vK.z*5.)*sin(vP.y*4.+vK.z*9.); float z=sqrt(max(1.-r*r,0.)); vec3 n=vec3(vP,z); float l=dot(n,uLv)*.5+.5; c=mix(c*vec3(.84,.87,.95),c,smoothstep(.2,.8,l)); a=smoothstep(1.,.42,r+w+max(vK.y-.45,0.)*.9); }\n  else if(k<1.5){ float d=star(vP); float w=fwidth(d)*1.2; a=smoothstep(w,-w,d); c+=.35*smoothstep(-.1,-.4,d); }\n  else if(k<2.5){ vec2 q=abs(vP)-vec2(.62,.95); a=step(max(q.x,q.y),0.); c*=.8+.35*abs(cos(vK.z)); }\n  else if(k<3.5){ float g=max(0.,1.-r); a=g*g*1.6+pow(max(0.,1.-abs(vP.x)*9.),2.)*max(0.,1.-abs(vP.y))+pow(max(0.,1.-abs(vP.y)*9.),2.)*max(0.,1.-abs(vP.x)); a=min(a,1.); }\n  else if(k<4.5){ float t=abs(r-.82); a=smoothstep(.17,.05,t); }\n  else if(k<6.5){ float g=max(0.,1.-r); a=k<5.5?min(1.,g*g*2.4):g*g*(3.-2.*g); }\n  else { vec2 q=abs(vP); float d=length(q+vec2(.68,0.))-1.21; a=smoothstep(.05,-.05,d); c*=.86+.2*smoothstep(.02,.09,q.x); }\n  a*=vC.a; if(a<.004) discard; o=vec4(c,a); }\n');
    this.ed_1 = new Program(this.ob_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vT; out vec4 vC;\nvoid main(){ vec3 r=uRight,u=uUp; if(i0.w>.5){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } vT=mix(i2.xy,i2.zw,vec2(aQ.x*.5+.5,.5-aQ.y*.5)); vC=i3; gl_Position=uVP*vec4(i0.xyz+r*(i1.x+aQ.x*i1.z)+u*(i1.y+aQ.y*i1.w),1.); if(i0.w<.5) gl_Position.z=-.999*gl_Position.w; }\n', '#version 300 es\nprecision mediump float; in vec2 vT; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vT); o=t*vec4(vC.rgb*vC.a,vC.a); if(o.a<.004) discard; }');
    this.vc_1 = this.ob_1.x15();
    this.tc_1.r3();
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(7);
    while (tmp_0 < 7) {
      var tmp_2 = tmp_0;
      tmp_1[tmp_2] = create$solid(this, get_THINGS().p(tmp_2));
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.fd_1 = tmp_1;
    this.gd_1 = create$solid(this, 'buoy');
    this.hd_1 = new Batch(Companion_instance_16.tv(this.ob_1, this.pb_1('hole')));
    this.id_1 = create$solid(this, 'plate');
    this.jd_1 = create$solid(this, 'hook');
    this.kd_1 = create$solid(this, 'ship');
    this.ld_1 = create$solid(this, 'tug');
    this.md_1 = create$solid(this, 'gullfly');
    this.nd_1 = create$solid(this, 'spot');
    this.od_1 = new Batch(tubing(this, 3, 12), tubing(this, 1, 6));
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = get_PROPS().i();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_6 = Array(tmp_5);
    while (tmp_4 < tmp_5) {
      var tmp_7 = tmp_4;
      tmp_6[tmp_7] = create$solid(this, get_PROPS().p(tmp_7));
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.pd_1 = tmp_6;
    this.rd_1 = new Batch(null);
    this.qd_1 = new Batch(null);
    this.ud_1 = new Batch(null);
    this.vd_1 = new Batch(null);
    this.wd_1 = new Batch(null);
    var tmp_8 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_8.yd_1 = arrayConcat([_get_pins__dc0ux9(this), [_get_buoy__d4jfce(this), _get_hole__d7qaa3(this), _get_plate__csikjp(this), _get_hook__d7qcnc(this), _get_ship__ddnhxr(this), _get_tug__e6hjkb(this), _get_gull__d7abrx(this), _get_spot__ddsqdl(this)], _get_prop__dc6mh4(this)]);
    var tmp_9 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_9.xd_1 = arrayConcat([_get_opaque__gufa4q(this), [_get_cords__iw5qn8(this), _get_one__e6e7e3(this), _get_blobs__jewp9h(this), _get_pools__cqmejq(this), _get_parts__cy9fyn(this), _get_signs__bexdc5(this)]]);
    this.ob_1.y15(this.zd_1);
    this.ub_1 = emptyList();
    this.vb_1 = emptyList();
    this.tb_1 = true;
  };
  protoOf(Scene).z15 = function (width, height) {
    this.nc_1 = width;
    this.oc_1 = height;
    if (this.ac_1 <= 1.0) {
      this.ac_1 = this.nc_1;
      this.bc_1 = this.oc_1;
    }
    aim(this);
    if (!this.uc_1) {
      this.ge_1 = this.je_1;
      this.he_1 = this.ke_1;
      this.ie_1 = this.le_1;
    }
  };
  protoOf(Scene).a16 = function (x, y, z) {
    place_0(this, this.ge_1, this.he_1, this.ie_1);
    toScreen(this, x, y, z);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.pe_1[0], this.pe_1[1]]);
  };
  protoOf(Scene).rk = function (px, py, height) {
    place_0(this, this.ge_1, this.he_1, this.ie_1);
    // Inline function 'kotlin.math.tan' call
    var x = 21.0 * 0.017453292 / 2;
    var t = Math.tan(x);
    var a = (px / this.nc_1 * 2 - 1) * t * this.nc_1 / this.oc_1;
    var b = (1 - py / this.oc_1 * 2) * t;
    var dx = this.ae_1[0] * a + this.ae_1[1] * b - this.ae_1[2];
    var dy = this.ae_1[4] * a + this.ae_1[5] * b - this.ae_1[6];
    var dz = this.ae_1[8] * a + this.ae_1[9] * b - this.ae_1[10];
    var k = (height - this.me_1[1]) / dy;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.me_1[0] + dx * k, this.me_1[2] + dz * k]);
  };
  protoOf(Scene).b16 = function (raw) {
    var mark = Monotonic_instance.q6();
    // Inline function 'kotlin.math.min' call
    var r = Math.min(raw, 0.1);
    var tmp = this;
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    var x = r - this.qe_1;
    if (Math.abs(x) < this.qe_1 * 0.6) {
      tmp_0 = this.qe_1 + (r - this.qe_1) * 0.12;
    } else {
      tmp_0 = r;
    }
    tmp.qe_1 = tmp_0;
    var tmp_1;
    if (this.fc_1) {
      tmp_1 = 0.0;
    } else {
      // Inline function 'kotlin.math.min' call
      var a = this.qe_1;
      tmp_1 = Math.min(a, 0.05);
    }
    var dt = tmp_1;
    var _unary__edvuaz = this.se_1;
    this.se_1 = _unary__edvuaz + 1 | 0;
    this.re_1[_unary__edvuaz] = raw * 1000;
    if (this.se_1 === this.re_1.length) {
      this.se_1 = 0;
      var s = sortedArray(this.re_1);
      var tmp_2 = this;
      // Inline function 'kotlin.floatArrayOf' call
      tmp_2.ue_1 = new Float32Array([average(s), s[285], s[297], this.te_1 / 300]);
      this.te_1 = 0.0;
      var tmp0_safe_receiver = this.ve_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.ue_1);
    }
    this.pc_1 = this.pc_1 + dt;
    var p = this.rb_1;
    if (p == null) {
      this.ob_1.i15(this.nc_1, this.oc_1, 0.35, 0.75, 0.9);
      this.qb_1(dt);
      return Unit_instance;
    }
    var steps = dt > 0.026 ? 2 : 1;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < steps)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.rb_1 === p) {
          p.c16(dt / steps);
          this.xb_1.ru(p.pl());
          this.qb_1(dt / steps);
          p.pl().wl_1 = 0;
        }
      }
       while (inductionVariable < steps);
    this.xb_1.su(dt, p.qz());
    // Inline function 'kotlin.math.exp' call
    var x_0 = -dt * 5.0;
    var e = 1 - Math.exp(x_0);
    this.ge_1 = this.ge_1 + (this.je_1 - this.ge_1) * e;
    this.he_1 = this.he_1 + (this.ke_1 - this.he_1) * e;
    this.ie_1 = this.ie_1 + (this.le_1 - this.ie_1) * e;
    if (this.tb_1) {
      this.tb_1 = false;
      var _iterator__ex2g4s = plus(this.ub_1, this.vb_1).f();
      while (_iterator__ex2g4s.g()) {
        var g = _iterator__ex2g4s.h();
        g.yv();
      }
      var s_0 = new Set3(ensureNotNull(this.rb_1), this.sb_1);
      this.ub_1 = s_0.yx_1.wx(this.ob_1);
      this.vb_1 = s_0.zx_1.wx(this.ob_1);
      this.wb_1 = s_0.ay_1;
      this.sd_1 = s_0.by_1;
      this.td_1 = s_0.cy_1;
    }
    fill_3(this, ensureNotNull(this.rb_1));
    send(this);
    draw_0(this, ensureNotNull(this.rb_1));
    var tmp_3 = this;
    var tmp_4 = this.te_1;
    // Inline function 'kotlin.Long.div' call
    var this_0 = _Duration___get_inWholeMicroseconds__impl__8oe8vv(ValueTimeMark__elapsedNow_impl_eonqvs(mark));
    tmp_3.te_1 = tmp_4 + toNumber(this_0) / 1000.0;
  };
  var properties_initialized_Scene_kt_8ymtvo;
  function _init_properties_Scene_kt__amsuee() {
    if (!properties_initialized_Scene_kt_8ymtvo) {
      properties_initialized_Scene_kt_8ymtvo = true;
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list = ArrayList_init_$Create$_0(7);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < 7)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$4 = index === 0 ? 'pin' : 'pin' + index;
          list.n(tmp$ret$4);
        }
         while (inductionVariable < 7);
      THINGS = plus(list, listOf_0(['buoy', 'hole', 'plate', 'hook', 'ship', 'tug', 'gullfly', 'spot']));
    }
  }
  function apart($this, a, b) {
    var far = 0.0;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a0 = 1.0E9;
        var a1 = -1.0E9;
        var b0 = 1.0E9;
        var b1 = -1.0E9;
        var i = k;
        while (i < a.length) {
          var tmp0 = a0;
          // Inline function 'kotlin.math.min' call
          var b_0 = a[i];
          a0 = Math.min(tmp0, b_0);
          var tmp0_0 = a1;
          // Inline function 'kotlin.math.max' call
          var b_1 = a[i];
          a1 = Math.max(tmp0_0, b_1);
          i = i + 2 | 0;
        }
        i = k;
        while (i < b.length) {
          var tmp0_1 = b0;
          // Inline function 'kotlin.math.min' call
          var b_2 = b[i];
          b0 = Math.min(tmp0_1, b_2);
          var tmp0_2 = b1;
          // Inline function 'kotlin.math.max' call
          var b_3 = b[i];
          b1 = Math.max(tmp0_2, b_3);
          i = i + 2 | 0;
        }
        var tmp0_3 = far;
        var tmp0_4 = a0 - b1;
        // Inline function 'kotlin.math.max' call
        var b_4 = b0 - a1;
        // Inline function 'kotlin.math.max' call
        var b_5 = Math.max(tmp0_4, b_4);
        far = Math.max(tmp0_3, b_5);
      }
       while (inductionVariable <= 1);
    return far;
  }
  function square($this, x, z, l, j) {
    var ax = l[imul(2, j)];
    var az = l[imul(2, j) + 1 | 0];
    var dx = l[imul(2, j) + 2 | 0] - ax;
    var dz = l[imul(2, j) + 3 | 0] - az;
    var u = coerceIn_0(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz + 1.0E-9), 0.0, 1.0);
    var ex = ax + dx * u - x;
    var ez = az + dz * u - z;
    return ex * ex + ez * ez;
  }
  function cross($this, a, i, b, j) {
    var s1 = cross$s(a[imul(2, i)], a[imul(2, i) + 1 | 0], a[imul(2, i) + 2 | 0], a[imul(2, i) + 3 | 0], b[imul(2, j)], b[imul(2, j) + 1 | 0]);
    var s2 = cross$s(a[imul(2, i)], a[imul(2, i) + 1 | 0], a[imul(2, i) + 2 | 0], a[imul(2, i) + 3 | 0], b[imul(2, j) + 2 | 0], b[imul(2, j) + 3 | 0]);
    var s3 = cross$s(b[imul(2, j)], b[imul(2, j) + 1 | 0], b[imul(2, j) + 2 | 0], b[imul(2, j) + 3 | 0], a[imul(2, i)], a[imul(2, i) + 1 | 0]);
    var s4 = cross$s(b[imul(2, j)], b[imul(2, j) + 1 | 0], b[imul(2, j) + 2 | 0], b[imul(2, j) + 3 | 0], a[imul(2, i) + 2 | 0], a[imul(2, i) + 3 | 0]);
    return s1 * s2 < 0 && s3 * s4 < 0;
  }
  function cross$s(px, pz, qx, qz, x, z) {
    return (qx - px) * (z - pz) - (qz - pz) * (x - px);
  }
  function round$x($p, i) {
    return $p[imul(2, i)] / 16.0;
  }
  function round$z($p, i) {
    return $p[imul(2, i) + 1 | 0] / 16.0;
  }
  function Companion_18() {
    this.d16_1 = 3;
    this.e16_1 = 26;
    this.f16_1 = 0.27;
  }
  protoOf(Companion_18).g16 = function (a, b) {
    var away = apart(this, a, b);
    if (away > 0.6)
      return away;
    var inductionVariable = 0;
    var last = (a.length / 2 | 0) - 1 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = (b.length / 2 | 0) - 1 | 0;
        if (inductionVariable_0 < last_0)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (cross(this, a, i, b, j))
              return 0.0;
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    var m = 1.0E9;
    var inductionVariable_1 = 0;
    var last_1 = a.length / 2 | 0;
    if (inductionVariable_1 < last_1)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        var last_2 = (b.length / 2 | 0) - 1 | 0;
        if (inductionVariable_2 < last_2)
          do {
            var j_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var tmp0 = m;
            // Inline function 'kotlin.math.min' call
            var b_0 = square(this, a[imul(2, i_0)], a[imul(2, i_0) + 1 | 0], b, j_0);
            m = Math.min(tmp0, b_0);
          }
           while (inductionVariable_2 < last_2);
      }
       while (inductionVariable_1 < last_1);
    var inductionVariable_3 = 0;
    var last_3 = b.length / 2 | 0;
    if (inductionVariable_3 < last_3)
      do {
        var i_1 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var inductionVariable_4 = 0;
        var last_4 = (a.length / 2 | 0) - 1 | 0;
        if (inductionVariable_4 < last_4)
          do {
            var j_1 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            var tmp0_0 = m;
            // Inline function 'kotlin.math.min' call
            var b_1 = square(this, b[imul(2, i_1)], b[imul(2, i_1) + 1 | 0], a, j_1);
            m = Math.min(tmp0_0, b_1);
          }
           while (inductionVariable_4 < last_4);
      }
       while (inductionVariable_3 < last_3);
    // Inline function 'kotlin.math.sqrt' call
    var x = m;
    return Math.sqrt(x);
  };
  protoOf(Companion_18).h16 = function (p) {
    var m = p.length / 2 | 0;
    var o = ArrayList_init_$Create$();
    o.n(round$x(p, 0));
    o.n(round$z(p, 0));
    var inductionVariable = 1;
    var last = m - 1 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var la = hypot_0(round$x(p, i - 1 | 0) - round$x(p, i), round$z(p, i - 1 | 0) - round$z(p, i));
        var lb = hypot_0(round$x(p, i + 1 | 0) - round$x(p, i), round$z(p, i + 1 | 0) - round$z(p, i));
        // Inline function 'kotlin.math.min' call
        // Inline function 'kotlin.math.min' call
        var b = Math.min(la, lb) * 0.5;
        var r = Math.min(0.8, b);
        var ax = round$x(p, i) + (round$x(p, i - 1 | 0) - round$x(p, i)) / la * r;
        var az = round$z(p, i) + (round$z(p, i - 1 | 0) - round$z(p, i)) / la * r;
        var bx = round$x(p, i) + (round$x(p, i + 1 | 0) - round$x(p, i)) / lb * r;
        var bz = round$z(p, i) + (round$z(p, i + 1 | 0) - round$z(p, i)) / lb * r;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 8)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var t = k / 8.0;
            var u = 1 - t;
            o.n(u * u * ax + 2 * u * t * round$x(p, i) + t * t * bx);
            o.n(u * u * az + 2 * u * t * round$z(p, i) + t * t * bz);
          }
           while (inductionVariable_0 <= 8);
      }
       while (inductionVariable < last);
    o.n(round$x(p, m - 1 | 0));
    o.n(round$z(p, m - 1 | 0));
    var n = o.i() / 2 | 0;
    var s = new Float32Array(n);
    var inductionVariable_1 = 1;
    if (inductionVariable_1 < n)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        s[i_0] = s[i_0 - 1 | 0] + hypot_0(o.p(imul(2, i_0)) - o.p(imul(2, i_0) - 2 | 0), o.p(imul(2, i_0) + 1 | 0) - o.p(imul(2, i_0) - 1 | 0));
      }
       while (inductionVariable_1 < n);
    var out = new Float32Array(52);
    var j = 1;
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 26)
      do {
        var k_0 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var d = s[n - 1 | 0] * k_0 / 25;
        while (j < (n - 1 | 0) && s[j] < d) {
          j = j + 1 | 0;
        }
        var t_0 = coerceIn_0((d - s[j - 1 | 0]) / (s[j] - s[j - 1 | 0] + 1.0E-9), 0.0, 1.0);
        out[imul(2, k_0)] = o.p(imul(2, j) - 2 | 0) + (o.p(imul(2, j)) - o.p(imul(2, j) - 2 | 0)) * t_0;
        out[imul(2, k_0) + 1 | 0] = o.p(imul(2, j) - 1 | 0) + (o.p(imul(2, j) + 1 | 0) - o.p(imul(2, j) - 1 | 0)) * t_0;
      }
       while (inductionVariable_2 < 26);
    return out;
  };
  var Companion_instance_18;
  function Companion_getInstance_18() {
    return Companion_instance_18;
  }
  function Pile(number, paths, color, boats, docks, hooks, hard, ice, hidden) {
    ice = ice === VOID ? new Int32Array(color.length) : ice;
    hidden = hidden === VOID ? booleanArray(color.length) : hidden;
    this.cl_1 = number;
    this.dl_1 = paths;
    this.el_1 = color;
    this.fl_1 = boats;
    this.gl_1 = docks;
    this.hl_1 = hooks;
    this.il_1 = hard;
    this.jl_1 = ice;
    this.kl_1 = hidden;
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.dl_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = Companion_instance_18.h16(item);
      destination.n(tmp$ret$2);
    }
    tmp.ll_1 = destination;
    var tmp_0 = 0;
    var tmp_1 = this.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = ArrayList_init_$Create$();
      tmp_0 = tmp_0 + 1 | 0;
    }
    var up = tmp_2;
    var tmp_3 = 0;
    var tmp_4 = this.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_5 = Array(tmp_4);
    while (tmp_3 < tmp_4) {
      tmp_5[tmp_3] = ArrayList_init_$Create$();
      tmp_3 = tmp_3 + 1 | 0;
    }
    var dn = tmp_5;
    var inductionVariable = 0;
    var last = this.fk();
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < j)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (Companion_instance_18.g16(this.ll_1.p(i), this.ll_1.p(j)) < 0.27) {
              up[i].n(j);
              dn[j].n(i);
            }
          }
           while (inductionVariable_0 < j);
      }
       while (inductionVariable < last);
    var tmp_6 = this;
    var tmp_7 = 0;
    var tmp_8 = this.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_9 = Array(tmp_8);
    while (tmp_7 < tmp_8) {
      var tmp_10 = tmp_7;
      tmp_9[tmp_10] = toIntArray(up[tmp_10]);
      tmp_7 = tmp_7 + 1 | 0;
    }
    tmp_6.ml_1 = tmp_9;
    var tmp_11 = this;
    var tmp_12 = 0;
    var tmp_13 = this.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_14 = Array(tmp_13);
    while (tmp_12 < tmp_13) {
      var tmp_15 = tmp_12;
      tmp_14[tmp_15] = toIntArray(dn[tmp_15]);
      tmp_12 = tmp_12 + 1 | 0;
    }
    tmp_11.nl_1 = tmp_14;
  }
  protoOf(Pile).fk = function () {
    return this.el_1.length;
  };
  function Out(left) {
    this.i16_1 = left;
  }
  function go($this, l, bad, way, o) {
    if (l.ib())
      return true;
    var _unary__edvuaz = o.i16_1;
    o.i16_1 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz <= 0)
      return false;
    var a = new Long(1939669891, 342167472);
    var inductionVariable = 0;
    var last = l.zi_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        a = bitwiseXor(a, l.zi_1[i] ? add(numberToLong(i), new Long(1, 0)) : new Long(0, 0));
        a = multiply(a, new Long(435, 256));
      }
       while (inductionVariable <= last);
    if (!bad.n(a))
      return false;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_indices_1(l.zi_1);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable_0 = tmp0.t_1;
    var last_0 = tmp0.u_1;
    if (inductionVariable_0 <= last_0)
      do {
        var element = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var it = element;
        var t = l.j16(it);
        if (t.equals(Tap_BOAT_getInstance()) || t.equals(Tap_HOOK_getInstance())) {
          destination.n(element);
        }
      }
       while (!(element === last_0));
    // Inline function 'kotlin.collections.sortedByDescending' call
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = Loader$go$lambda(l);
    var tmp$ret$4 = new sam$kotlin_Comparator$0_1(tmp);
    var c = sortedWith(destination, tmp$ret$4);
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var i_0 = _iterator__ex2g4s.h();
      var n = l.am();
      n.k16(i_0);
      way.n(i_0);
      if (go($this, n, bad, way, o))
        return true;
      way.l2(way.i() - 1 | 0);
      if (o.i16_1 <= 0)
        return false;
    }
    return false;
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.l16_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).l6 = function (a, b) {
    return this.l16_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).a2 = function () {
    return this.l16_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function Loader$go$lambda($l) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = Loader_instance.m16($l, b);
      var tmp$ret$2 = Loader_instance.m16($l, a);
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function Loader() {
  }
  protoOf(Loader).n16 = function (l, budget) {
    var way = ArrayList_init_$Create$();
    return go(this, l, HashSet_init_$Create$(), way, new Out(budget)) ? way : null;
  };
  protoOf(Loader).wm = function (l, budget, $super) {
    budget = budget === VOID ? 20000 : budget;
    return $super === VOID ? this.n16(l, budget) : $super.n16.call(this, l, budget);
  };
  protoOf(Loader).m16 = function (l, i) {
    var p = l.yi_1;
    var v = 0;
    if (l.j16(i).equals(Tap_BOAT_getInstance()))
      v = v + 60 | 0;
    else {
      v = v - 12 | 0;
      var c = p.el_1[i];
      var tmp0 = l.bj_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element >= 0 && p.el_1[element] === c) {
            tmp$ret$0 = true;
            break $l$block;
          }
        }
        tmp$ret$0 = false;
      }
      if (tmp$ret$0)
        v = v + 6 | 0;
    }
    var indexedObject = p.nl_1[i];
    var inductionVariable_0 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_0 < last_0) {
      var j = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (l.zi_1[j]) {
        // Inline function 'kotlin.collections.count' call
        var count = 0;
        var indexedObject_0 = p.ml_1[j];
        var inductionVariable_1 = 0;
        var last_1 = indexedObject_0.length;
        while (inductionVariable_1 < last_1) {
          var element_0 = indexedObject_0[inductionVariable_1];
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (l.zi_1[element_0]) {
            count = count + 1 | 0;
          }
        }
        var free = count === 1;
        if (free) {
          v = v + 5 | 0;
          var indexedObject_1 = l.cj_1;
          var inductionVariable_2 = 0;
          var last_2 = indexedObject_1.length;
          while (inductionVariable_2 < last_2) {
            var d = indexedObject_1[inductionVariable_2];
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            if (d >= 0 && p.fl_1[d] === p.el_1[j])
              v = v + 9 | 0;
          }
        } else
          v = v + 2 | 0;
      }
    }
    return v;
  };
  protoOf(Loader).ym = function (l) {
    var tmp0_safe_receiver = this.n16(l, 6000);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : firstOrNull(tmp0_safe_receiver);
    var tmp;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices_1(l.zi_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var inductionVariable = tmp0.t_1;
      var last = tmp0.u_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          var t = l.j16(it);
          if (t.equals(Tap_BOAT_getInstance()) || t.equals(Tap_HOOK_getInstance())) {
            destination.n(element);
          }
        }
         while (!(element === last));
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.maxByOrNull' call
        var iterator = destination.f();
        if (!iterator.g()) {
          tmp$ret$3 = null;
          break $l$block_0;
        }
        var maxElem = iterator.h();
        if (!iterator.g()) {
          tmp$ret$3 = maxElem;
          break $l$block_0;
        }
        var it_0 = maxElem;
        var maxValue = Loader_instance.m16(l, it_0);
        do {
          var e = iterator.h();
          var v = Loader_instance.m16(l, e);
          if (compareTo_0(maxValue, v) < 0) {
            maxElem = e;
            maxValue = v;
          }
        }
         while (iterator.g());
        tmp$ret$3 = maxElem;
      }
      tmp = tmp$ret$3;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  };
  var Loader_instance;
  function Loader_getInstance() {
    return Loader_instance;
  }
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Tap_BOAT_instance = new Tap('BOAT', 0);
    Tap_HOOK_instance = new Tap('HOOK', 1);
    Tap_COVERED_instance = new Tap('COVERED', 2);
    Tap_FROZEN_instance = new Tap('FROZEN', 3);
    Tap_FULL_instance = new Tap('FULL', 4);
    Tap_NO_instance = new Tap('NO', 5);
  }
  var Tap_BOAT_instance;
  var Tap_HOOK_instance;
  var Tap_COVERED_instance;
  var Tap_FROZEN_instance;
  var Tap_FULL_instance;
  var Tap_NO_instance;
  function Tap(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function place_1($this, c) {
    var b = -1;
    var inductionVariable = 0;
    var last = $this.cj_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var d = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.cj_1[d] >= 0 && $this.yi_1.fl_1[$this.cj_1[d]] === c && $this.dj_1[d] < 3 && (b < 0 || $this.dj_1[d] > $this.dj_1[b]))
          b = d;
      }
       while (inductionVariable <= last);
    return b;
  }
  function load_0($this, i, d) {
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$0 = new Int32Array([i, d, -1]);
    $this.gj_1.n(tmp$ret$0);
    var _array__4zh2yp = $this.dj_1;
    _array__4zh2yp[d] = _array__4zh2yp[d] + 1 | 0;
    if ($this.dj_1[d] === 3) {
      var full = $this.cj_1[d];
      $this.fj_1 = $this.fj_1 - 1 | 0;
      $this.dj_1[d] = 0;
      var tmp;
      if ($this.ej_1 < $this.yi_1.fl_1.length) {
        var _unary__edvuaz = $this.ej_1;
        $this.ej_1 = _unary__edvuaz + 1 | 0;
        tmp = _unary__edvuaz;
      } else {
        tmp = -1;
      }
      $this.cj_1[d] = tmp;
      // Inline function 'kotlin.intArrayOf' call
      var tmp$ret$1 = new Int32Array([-1, d, full, $this.cj_1[d]]);
      $this.gj_1.n(tmp$ret$1);
    }
  }
  function Tap_BOAT_getInstance() {
    static_init_6();
    return Tap_BOAT_instance;
  }
  function Tap_HOOK_getInstance() {
    static_init_6();
    return Tap_HOOK_instance;
  }
  function Tap_COVERED_getInstance() {
    static_init_6();
    return Tap_COVERED_instance;
  }
  function Tap_FROZEN_getInstance() {
    static_init_6();
    return Tap_FROZEN_instance;
  }
  function Tap_FULL_getInstance() {
    static_init_6();
    return Tap_FULL_instance;
  }
  function Tap_NO_getInstance() {
    static_init_6();
    return Tap_NO_instance;
  }
  function Loading(p) {
    this.yi_1 = p;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.yi_1.fk();
    var tmp_2 = booleanArray(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = true;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.zi_1 = tmp_2;
    this.aj_1 = 0;
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = this.yi_1.hl_1;
    var tmp_6 = new Int32Array(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = -1;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.bj_1 = tmp_6;
    var tmp_7 = this;
    var tmp_8 = 0;
    var tmp_9 = this.yi_1.gl_1;
    var tmp_10 = new Int32Array(tmp_9);
    while (tmp_8 < tmp_9) {
      var tmp_11 = tmp_8;
      tmp_10[tmp_11] = tmp_11 < this.yi_1.fl_1.length ? tmp_11 : -1;
      tmp_8 = tmp_8 + 1 | 0;
    }
    tmp_7.cj_1 = tmp_10;
    this.dj_1 = new Int32Array(this.yi_1.gl_1);
    var tmp_12 = this;
    var tmp0 = this.yi_1.gl_1;
    // Inline function 'kotlin.math.min' call
    var b = this.yi_1.fl_1.length;
    tmp_12.ej_1 = Math.min(tmp0, b);
    this.fj_1 = this.yi_1.fl_1.length;
    this.gj_1 = ArrayList_init_$Create$();
  }
  protoOf(Loading).o16 = function (i) {
    var indexedObject = this.yi_1.ml_1[i];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var j = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (this.zi_1[j])
        return true;
    }
    return false;
  };
  protoOf(Loading).p16 = function (i) {
    return this.yi_1.jl_1[i] <= this.aj_1;
  };
  protoOf(Loading).q16 = function (i) {
    return !this.yi_1.kl_1[i] || !this.o16(i);
  };
  protoOf(Loading).j16 = function (i) {
    var tmp;
    if (!this.zi_1[i]) {
      tmp = Tap_NO_getInstance();
    } else {
      if (!this.p16(i)) {
        tmp = Tap_FROZEN_getInstance();
      } else {
        if (this.o16(i)) {
          tmp = Tap_COVERED_getInstance();
        } else {
          if (place_1(this, this.yi_1.el_1[i]) >= 0) {
            tmp = Tap_BOAT_getInstance();
          } else {
            var tmp0 = this.bj_1;
            var tmp$ret$0;
            $l$block: {
              // Inline function 'kotlin.collections.any' call
              var inductionVariable = 0;
              var last = tmp0.length;
              while (inductionVariable < last) {
                var element = tmp0[inductionVariable];
                inductionVariable = inductionVariable + 1 | 0;
                if (element < 0) {
                  tmp$ret$0 = true;
                  break $l$block;
                }
              }
              tmp$ret$0 = false;
            }
            if (tmp$ret$0) {
              tmp = Tap_HOOK_getInstance();
            } else {
              tmp = Tap_FULL_getInstance();
            }
          }
        }
      }
    }
    return tmp;
  };
  protoOf(Loading).qk = function (i, force) {
    this.gj_1.r3();
    var a = this.j16(i);
    if (force && (a.equals(Tap_COVERED_getInstance()) || a.equals(Tap_FROZEN_getInstance()))) {
      var tmp;
      if (place_1(this, this.yi_1.el_1[i]) >= 0) {
        tmp = Tap_BOAT_getInstance();
      } else {
        var tmp0 = this.bj_1;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable = 0;
          var last = tmp0.length;
          while (inductionVariable < last) {
            var element = tmp0[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            if (element < 0) {
              tmp$ret$0 = true;
              break $l$block;
            }
          }
          tmp$ret$0 = false;
        }
        if (tmp$ret$0) {
          tmp = Tap_HOOK_getInstance();
        } else {
          tmp = Tap_FULL_getInstance();
        }
      }
      a = tmp;
    }
    if (!a.equals(Tap_BOAT_getInstance()) && !a.equals(Tap_HOOK_getInstance()))
      return a;
    this.zi_1[i] = false;
    this.aj_1 = this.aj_1 + 1 | 0;
    if (a.equals(Tap_HOOK_getInstance())) {
      var tmp0_0 = this.bj_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var inductionVariable_0 = 0;
        var last_0 = tmp0_0.length - 1 | 0;
        if (inductionVariable_0 <= last_0)
          do {
            var index = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (tmp0_0[index] < 0) {
              tmp$ret$2 = index;
              break $l$block_0;
            }
          }
           while (inductionVariable_0 <= last_0);
        tmp$ret$2 = -1;
      }
      var h = tmp$ret$2;
      this.bj_1[h] = i;
      // Inline function 'kotlin.intArrayOf' call
      var tmp$ret$4 = new Int32Array([i, -1, h]);
      this.gj_1.n(tmp$ret$4);
    } else {
      load_0(this, i, place_1(this, this.yi_1.el_1[i]));
    }
    var again = true;
    while (again) {
      again = false;
      var inductionVariable_1 = 0;
      var last_1 = this.bj_1.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        $l$loop: do {
          var h_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var r = this.bj_1[h_0];
          if (r < 0)
            continue $l$loop;
          var d = place_1(this, this.yi_1.el_1[r]);
          if (d >= 0) {
            this.bj_1[h_0] = -1;
            load_0(this, r, d);
            again = true;
          }
        }
         while (inductionVariable_1 <= last_1);
    }
    return a;
  };
  protoOf(Loading).k16 = function (i, force, $super) {
    force = force === VOID ? false : force;
    return $super === VOID ? this.qk(i, force) : $super.qk.call(this, i, force);
  };
  protoOf(Loading).pk = function () {
    var tmp = this;
    // Inline function 'kotlin.collections.plus' call
    var tmp0 = this.bj_1;
    // Inline function 'kotlin.intArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var elements = new Int32Array([-1]);
    tmp.bj_1 = primitiveArrayConcat([tmp0, elements]);
  };
  protoOf(Loading).ib = function () {
    var tmp;
    var tmp0 = this.zi_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.none' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (element) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      var tmp0_0 = this.bj_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable_0 = 0;
        var last_0 = tmp0_0.length;
        while (inductionVariable_0 < last_0) {
          var element_0 = tmp0_0[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!(element_0 < 0)) {
            tmp$ret$2 = false;
            break $l$block_0;
          }
        }
        tmp$ret$2 = true;
      }
      tmp = tmp$ret$2;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Loading).af = function () {
    var tmp;
    if (!this.ib()) {
      var tmp0 = get_indices_1(this.zi_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var inductionVariable = tmp0.t_1;
        var last = tmp0.u_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var it = element;
            var t = this.j16(it);
            if (t.equals(Tap_BOAT_getInstance()) || t.equals(Tap_HOOK_getInstance())) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
           while (!(element === last));
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Loading).am = function () {
    var l = new Loading(this.yi_1);
    var tmp0 = this.zi_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = l.zi_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    l.aj_1 = this.aj_1;
    var tmp_0 = l;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.bj_1 = this.bj_1.slice();
    var tmp0_0 = this.cj_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = l.cj_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.dj_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = l.dj_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_1, 0, 0, endIndex_1);
    l.ej_1 = this.ej_1;
    l.fj_1 = this.fj_1;
    return l;
  };
  function Landing(c, r, b, wait) {
    this.r16_1 = c;
    this.s16_1 = r;
    this.t16_1 = b;
    this.u16_1 = wait;
  }
  function wx($this, v) {
    return (v - ($this.ef_1 + $this.ff_1) / 2) * 1.5;
  }
  function wz($this, v) {
    return 1.75 + (v - $this.gf_1) * 1.5;
  }
  function queue($this, now) {
    var k = 0;
    var _iterator__ex2g4s = $this.pf_1.f();
    $l$loop_0: while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      if ($this.uf_1[b.b10_1])
        continue $l$loop_0;
      if (k > 2)
        break $l$loop_0;
      var x = (k - 1 | 0) * 3.7;
      var z = -2.9 - 4.0;
      if (now) {
        b.l10_1 = true;
        b.v16(x, z);
      } else {
        if (!b.l10_1) {
          b.l10_1 = true;
          b.v16(x + 5.0, z - 3.0);
        }
        b.w16(x, z, 0.9, VOID, VOID, b.e10_1 > x + 1.0 && b.g10_1 > z - 1.0 ? 2.5 : 0.0);
      }
      b.k10_1 = 0.68;
      k = k + 1 | 0;
    }
  }
  function stow($this, b, c) {
    var n = b.z10_1.i();
    c.i13_1 = 0.0;
    c.j13_1 = 0.1 + n * 0.72;
    c.h13_1 = b;
    b.z10_1.n(c);
    if (!$this.nf_1.j1(c)) {
      $this.nf_1.n(c);
    }
    return c;
  }
  function settle($this, now) {
    var inductionVariable = 0;
    var last = $this.of_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!$this.df_1.zi_1[i])
          continue $l$loop;
        var r = $this.of_1.p(i);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 36)
          do {
            var n = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var y = 0.635;
            var indexedObject = $this.cf_1.nl_1[i];
            var inductionVariable_1 = 0;
            var last_0 = indexedObject.length;
            while (inductionVariable_1 < last_0) {
              var j = indexedObject[inductionVariable_1];
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if ($this.df_1.zi_1[j]) {
                var o = $this.of_1.p(j);
                var inductionVariable_2 = 0;
                if (inductionVariable_2 < 35)
                  do {
                    var m = inductionVariable_2;
                    inductionVariable_2 = inductionVariable_2 + 1 | 0;
                    var dx = o.n11_1[m + 1 | 0] - o.n11_1[m];
                    var dz = o.p11_1[m + 1 | 0] - o.p11_1[m];
                    var u = coerceIn_0(((r.n11_1[n] - o.n11_1[m]) * dx + (r.p11_1[n] - o.p11_1[m]) * dz) / (dx * dx + dz * dz + 1.0E-6), 0.0, 1.0);
                    var d = hypot_0(o.n11_1[m] + dx * u - r.n11_1[n], o.p11_1[m] + dz * u - r.p11_1[n]);
                    if (d < 0.5) {
                      var e = 1 - d * d / (0.5 * 0.5);
                      var tmp0 = y;
                      var tmp = o.o11_1[m] - 0.635 + 2.33 * 0.135;
                      // Inline function 'kotlin.math.min' call
                      var b = e * 1.6;
                      // Inline function 'kotlin.math.max' call
                      var b_0 = 0.635 + tmp * Math.min(1.0, b);
                      y = Math.max(tmp0, b_0);
                    }
                  }
                   while (inductionVariable_2 < 35);
              }
            }
            r.o11_1[n] = y;
          }
           while (inductionVariable_0 < 36);
        // Inline function 'kotlin.repeat' call
        var inductionVariable_3 = 0;
        if (inductionVariable_3 < 2)
          do {
            var index = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var a = r.o11_1[0];
            var inductionVariable_4 = 1;
            if (inductionVariable_4 < 35)
              do {
                var n_0 = inductionVariable_4;
                inductionVariable_4 = inductionVariable_4 + 1 | 0;
                var b_1 = r.o11_1[n_0];
                // Inline function 'kotlin.math.max' call
                var b_2 = (a + 2 * b_1 + r.o11_1[n_0 + 1 | 0]) / 4;
                var tmp$ret$4 = Math.max(b_1, b_2);
                r.o11_1[n_0] = tmp$ret$4;
                a = b_1;
              }
               while (inductionVariable_4 < 35);
          }
           while (inductionVariable_3 < 2);
        if (now) {
          r.u15();
        } else {
          r.x16(true);
        }
      }
       while (inductionVariable <= last);
  }
  function target($this, d) {
    var tmp0 = $this.zf_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.lastOrNull' call
      var iterator = tmp0.o(tmp0.i());
      while (iterator.r2()) {
        var element = iterator.t2();
        if (numberToInt(element[1]) === d) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var a = tmp$ret$0;
    return !(a == null) ? numberToInt(a[0]) : $this.tf_1[d];
  }
  function send_0($this, r, c, hold) {
    var g = new Relief(-$this.if_1 - 1.5, -2.9 - 3.0, $this.if_1 + 1.5, $this.jf_1 + 1.0);
    g.d17(CargoPlay$send$lambda($this));
    var _iterator__ex2g4s = $this.of_1.f();
    while (_iterator__ex2g4s.g()) {
      var o = _iterator__ex2g4s.h();
      if (!(o === r) && o.s11_1 && !o.r14()) {
        g.a18(o, $this.xf_1.h17_1);
      }
    }
    var inductionVariable = 0;
    var last = $this.zl();
    if (inductionVariable < last)
      do {
        var h = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        g.b18($this.x14(h), 0.1, 0.3, 0.5 + 0.3);
      }
       while (inductionVariable < last);
    var h_0 = new Haul(r, c, c.x12_1, c.y12_1, c.z12_1, hold, g);
    r.d12_1 = h_0;
    return h_0.c19();
  }
  function Companion_19() {
    this.d19_1 = -2.9;
    this.e19_1 = 0.1;
    this.f19_1 = 0.58;
    this.g19_1 = 1.75;
    this.h19_1 = 0.5;
    this.i19_1 = -0.62;
  }
  var Companion_instance_19;
  function Companion_getInstance_19() {
    return Companion_instance_19;
  }
  function sam$com_thanhdesign_untieropedock_game_Strands_Above$0(function_0) {
    this.j19_1 = function_0;
  }
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0).k19 = function (r, i, s, j) {
    return this.j19_1(r, i, s, j);
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0).a2 = function () {
    return this.j19_1;
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Above) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function CargoPlay$strands$lambda(r, _unused_var__etf5q3, s, _unused_var__etf5q3_0) {
    return r > s ? 1 : -1;
  }
  function CargoPlay$send$lambda(this$0) {
    return function (x, z) {
      var tmp;
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(x) < this$0.if_1) {
        tmp_1 = z > -0.62;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = z < this$0.jf_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 0.635;
      } else {
        tmp = 0.3;
      }
      return tmp;
    };
  }
  function CargoPlay(p, l) {
    l = l === VOID ? new Loading(p) : l;
    this.cf_1 = p;
    this.df_1 = l;
    var tmp = this;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = this.cf_1.dl_1.f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var a = iterator.h();
    // Inline function 'kotlin.collections.minOf' call
    var iterator_0 = until(0, a.length / 2 | 0).f();
    if (!iterator_0.g())
      throw NoSuchElementException_init_$Create$();
    var it = iterator_0.h();
    var minValue = a[imul(2, it)];
    while (iterator_0.g()) {
      var it_0 = iterator_0.h();
      var v = a[imul(2, it_0)];
      if (compareTo_0(minValue, v) > 0) {
        minValue = v;
      }
    }
    var minValue_0 = minValue;
    while (iterator.g()) {
      var a_0 = iterator.h();
      // Inline function 'kotlin.collections.minOf' call
      var iterator_1 = until(0, a_0.length / 2 | 0).f();
      if (!iterator_1.g())
        throw NoSuchElementException_init_$Create$();
      var it_1 = iterator_1.h();
      var minValue_1 = a_0[imul(2, it_1)];
      while (iterator_1.g()) {
        var it_2 = iterator_1.h();
        var v_0 = a_0[imul(2, it_2)];
        if (compareTo_0(minValue_1, v_0) > 0) {
          minValue_1 = v_0;
        }
      }
      var v_1 = minValue_1;
      if (compareTo_0(minValue_0, v_1) > 0) {
        minValue_0 = v_1;
      }
    }
    tmp.ef_1 = minValue_0 / 16.0;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = this.cf_1.dl_1.f();
    if (!iterator_2.g())
      throw NoSuchElementException_init_$Create$();
    var a_1 = iterator_2.h();
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_3 = until(0, a_1.length / 2 | 0).f();
    if (!iterator_3.g())
      throw NoSuchElementException_init_$Create$();
    var it_3 = iterator_3.h();
    var maxValue = a_1[imul(2, it_3)];
    while (iterator_3.g()) {
      var it_4 = iterator_3.h();
      var v_2 = a_1[imul(2, it_4)];
      if (compareTo_0(maxValue, v_2) < 0) {
        maxValue = v_2;
      }
    }
    var maxValue_0 = maxValue;
    while (iterator_2.g()) {
      var a_2 = iterator_2.h();
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_4 = until(0, a_2.length / 2 | 0).f();
      if (!iterator_4.g())
        throw NoSuchElementException_init_$Create$();
      var it_5 = iterator_4.h();
      var maxValue_1 = a_2[imul(2, it_5)];
      while (iterator_4.g()) {
        var it_6 = iterator_4.h();
        var v_3 = a_2[imul(2, it_6)];
        if (compareTo_0(maxValue_1, v_3) < 0) {
          maxValue_1 = v_3;
        }
      }
      var v_4 = maxValue_1;
      if (compareTo_0(maxValue_0, v_4) < 0) {
        maxValue_0 = v_4;
      }
    }
    tmp_0.ff_1 = maxValue_0 / 16.0;
    var tmp_1 = this;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_5 = this.cf_1.dl_1.f();
    if (!iterator_5.g())
      throw NoSuchElementException_init_$Create$();
    var a_3 = iterator_5.h();
    // Inline function 'kotlin.collections.minOf' call
    var iterator_6 = until(0, a_3.length / 2 | 0).f();
    if (!iterator_6.g())
      throw NoSuchElementException_init_$Create$();
    var it_7 = iterator_6.h();
    var minValue_2 = a_3[imul(2, it_7) + 1 | 0];
    while (iterator_6.g()) {
      var it_8 = iterator_6.h();
      var v_5 = a_3[imul(2, it_8) + 1 | 0];
      if (compareTo_0(minValue_2, v_5) > 0) {
        minValue_2 = v_5;
      }
    }
    var minValue_3 = minValue_2;
    while (iterator_5.g()) {
      var a_4 = iterator_5.h();
      // Inline function 'kotlin.collections.minOf' call
      var iterator_7 = until(0, a_4.length / 2 | 0).f();
      if (!iterator_7.g())
        throw NoSuchElementException_init_$Create$();
      var it_9 = iterator_7.h();
      var minValue_4 = a_4[imul(2, it_9) + 1 | 0];
      while (iterator_7.g()) {
        var it_10 = iterator_7.h();
        var v_6 = a_4[imul(2, it_10) + 1 | 0];
        if (compareTo_0(minValue_4, v_6) > 0) {
          minValue_4 = v_6;
        }
      }
      var v_7 = minValue_4;
      if (compareTo_0(minValue_3, v_7) > 0) {
        minValue_3 = v_7;
      }
    }
    tmp_1.gf_1 = minValue_3 / 16.0;
    var tmp_2 = this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_8 = this.cf_1.dl_1.f();
    if (!iterator_8.g())
      throw NoSuchElementException_init_$Create$();
    var a_5 = iterator_8.h();
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_9 = until(0, a_5.length / 2 | 0).f();
    if (!iterator_9.g())
      throw NoSuchElementException_init_$Create$();
    var it_11 = iterator_9.h();
    var maxValue_2 = a_5[imul(2, it_11) + 1 | 0];
    while (iterator_9.g()) {
      var it_12 = iterator_9.h();
      var v_8 = a_5[imul(2, it_12) + 1 | 0];
      if (compareTo_0(maxValue_2, v_8) < 0) {
        maxValue_2 = v_8;
      }
    }
    var maxValue_3 = maxValue_2;
    while (iterator_8.g()) {
      var a_6 = iterator_8.h();
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_10 = until(0, a_6.length / 2 | 0).f();
      if (!iterator_10.g())
        throw NoSuchElementException_init_$Create$();
      var it_13 = iterator_10.h();
      var maxValue_4 = a_6[imul(2, it_13) + 1 | 0];
      while (iterator_10.g()) {
        var it_14 = iterator_10.h();
        var v_9 = a_6[imul(2, it_14) + 1 | 0];
        if (compareTo_0(maxValue_4, v_9) < 0) {
          maxValue_4 = v_9;
        }
      }
      var v_10 = maxValue_4;
      if (compareTo_0(maxValue_3, v_10) < 0) {
        maxValue_3 = v_10;
      }
    }
    tmp_2.hf_1 = maxValue_3 / 16.0;
    var tmp_3 = this;
    // Inline function 'kotlin.math.max' call
    var a_7 = (this.ff_1 - this.ef_1) / 2 * 1.5 + 0.8;
    tmp_3.if_1 = Math.max(a_7, 4.6);
    this.jf_1 = 1.75 + (this.hf_1 - this.gf_1) * 1.5 + 0.95;
    var tmp_4 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_4.kf_1 = new Float32Array([-this.if_1 - 0.25, -2.9 - 3.1, this.if_1 + 0.25, this.jf_1 + 0.35]);
    this.lf_1 = new Cues();
    this.mf_1 = emptyList();
    this.nf_1 = ArrayList_init_$Create$();
    var tmp_5 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = this.cf_1.fk();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$42 = new Rope(index, this.cf_1.el_1[index]);
        list.n(tmp$ret$42);
      }
       while (inductionVariable < size);
    tmp_5.of_1 = list;
    var tmp_6 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size_0 = this.cf_1.fl_1.length;
    var list_0 = ArrayList_init_$Create$_0(size_0);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp$ret$47 = new Boat(index_0, this.cf_1.fl_1[index_0]);
        list_0.n(tmp$ret$47);
      }
       while (inductionVariable_0 < size_0);
    tmp_6.pf_1 = list_0;
    this.qf_1 = ArrayList_init_$Create$();
    this.rf_1 = 0.0;
    this.sf_1 = new Float32Array(this.cf_1.gl_1);
    var tmp_7 = this;
    var tmp_8 = 0;
    var tmp_9 = this.cf_1.gl_1;
    var tmp_10 = new Int32Array(tmp_9);
    while (tmp_8 < tmp_9) {
      tmp_10[tmp_8] = -1;
      tmp_8 = tmp_8 + 1 | 0;
    }
    tmp_7.tf_1 = tmp_10;
    var tmp_11 = this;
    var tmp_12 = 0;
    var tmp_13 = this.cf_1.fl_1.length;
    var tmp_14 = booleanArray(tmp_13);
    while (tmp_12 < tmp_13) {
      var tmp_15 = tmp_12;
      tmp_14[tmp_15] = tmp_15 < this.df_1.ej_1;
      tmp_12 = tmp_12 + 1 | 0;
    }
    tmp_11.uf_1 = tmp_14;
    this.vf_1 = -1.0;
    this.wf_1 = ArrayList_init_$Create$();
    var tmp_16 = this;
    var tmp_17 = 1.22 * 0.135;
    var tmp_18 = CargoPlay$strands$lambda;
    tmp_16.xf_1 = new Strands(this.of_1, tmp_17, VOID, new sam$com_thanhdesign_untieropedock_game_Strands_Above$0(tmp_18));
    var _iterator__ex2g4s = this.pf_1.f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      b.l10_1 = false;
    }
    var inductionVariable_1 = 0;
    var last = this.of_1.i() - 1 | 0;
    if (inductionVariable_1 <= last)
      do {
        var i = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var r = this.of_1.p(i);
        var a_8 = this.cf_1.ll_1.p(i);
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < 36)
          do {
            var n = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var f = n * (26 - 1.0) / 35;
            var k = coerceAtMost(numberToInt(f), 24);
            r.n11_1[n] = wx(this, mix(a_8[imul(2, k)], a_8[imul(2, k) + 2 | 0], f - k));
            r.p11_1[n] = wz(this, mix(a_8[imul(2, k) + 1 | 0], a_8[imul(2, k) + 3 | 0], f - k));
            r.o11_1[n] = 0.635;
          }
           while (inductionVariable_2 < 36);
        r.s11_1 = this.df_1.zi_1[i];
        r.y11_1 = !this.df_1.q16(i);
        r.z11_1 = r.y11_1 ? 1.0 : 0.0;
        r.v11_1 = this.df_1.p16(i) ? 0.0 : 1.0;
        r.w11_1 = this.cf_1.jl_1[i] - this.df_1.aj_1 | 0;
      }
       while (inductionVariable_1 <= last);
    settle(this, true);
    this.xf_1.l19();
    var inductionVariable_3 = 0;
    var last_0 = this.cf_1.gl_1;
    if (inductionVariable_3 < last_0)
      $l$loop: do {
        var d = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var b_0 = this.df_1.cj_1[d];
        this.tf_1[d] = b_0;
        if (b_0 < 0)
          continue $l$loop;
        var o = this.pf_1.p(b_0);
        o.l10_1 = true;
        o.v16(this.lz(d), -2.9);
        // Inline function 'kotlin.repeat' call
        var times = this.df_1.dj_1[d];
        var inductionVariable_4 = 0;
        if (inductionVariable_4 < times)
          do {
            var index_1 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            stow(this, o, new Coil(o.c10_1)).a13_1 = 1.0;
          }
           while (inductionVariable_4 < times);
      }
       while (inductionVariable_3 < last_0);
    queue(this, true);
    var inductionVariable_5 = 0;
    var last_1 = this.zl();
    if (inductionVariable_5 < last_1)
      do {
        var h = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var r_0 = this.df_1.bj_1[h];
        var tmp_19;
        if (r_0 < 0) {
          tmp_19 = null;
        } else {
          // Inline function 'kotlin.also' call
          var this_0 = new Coil(this.cf_1.el_1[r_0]);
          this_0.x12_1 = this.x14(h);
          this_0.z12_1 = 0.1;
          this_0.y12_1 = 0.58;
          this_0.a13_1 = 1.0;
          this.nf_1.n(this_0);
          tmp_19 = this_0;
        }
        this.qf_1.n(tmp_19);
      }
       while (inductionVariable_5 < last_1);
    this.yf_1 = ArrayList_init_$Create$();
    this.zf_1 = ArrayList_init_$Create$();
  }
  protoOf(CargoPlay).qz = function () {
    return this.kf_1;
  };
  protoOf(CargoPlay).pl = function () {
    return this.lf_1;
  };
  protoOf(CargoPlay).m13 = function () {
    return this.mf_1;
  };
  protoOf(CargoPlay).v12 = function () {
    return this.nf_1;
  };
  protoOf(CargoPlay).fk = function () {
    return this.of_1;
  };
  protoOf(CargoPlay).a10 = function () {
    return this.pf_1;
  };
  protoOf(CargoPlay).zl = function () {
    return this.df_1.bj_1.length;
  };
  protoOf(CargoPlay).x14 = function (i) {
    var tmp = i - (this.zl() - 1 | 0) / 2.0;
    // Inline function 'kotlin.math.min' call
    var b = 2 * this.if_1 / this.zl();
    return tmp * Math.min(1.5, b);
  };
  protoOf(CargoPlay).lz = function (d) {
    return (d - (this.cf_1.gl_1 - 1 | 0) / 2.0) * 3.7;
  };
  protoOf(CargoPlay).tk = function (x, z) {
    var b = -1;
    var m = 1.0E9;
    var inductionVariable = 0;
    var last = this.of_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop_0: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!this.df_1.zi_1[i])
          continue $l$loop_0;
        var r = this.of_1.p(i);
        var d = 1.0E9;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 35)
          do {
            var n = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var dx = r.n11_1[n + 1 | 0] - r.n11_1[n];
            var dz = r.p11_1[n + 1 | 0] - r.p11_1[n];
            var u = coerceIn_0(((x - r.n11_1[n]) * dx + (z - r.p11_1[n]) * dz) / (dx * dx + dz * dz + 1.0E-6), 0.0, 1.0);
            var tmp0 = d;
            // Inline function 'kotlin.math.min' call
            var b_0 = hypot_0(r.n11_1[n] + dx * u - x, r.p11_1[n] + dz * u - z);
            d = Math.min(tmp0, b_0);
          }
           while (inductionVariable_0 < 35);
        if (d > 0.62)
          continue $l$loop_0;
        var v = d + (this.df_1.o16(i) ? 0.3 : 0.0) - i * 5.0E-4;
        if (v < m) {
          m = v;
          b = i;
        }
      }
       while (inductionVariable <= last);
    return b;
  };
  protoOf(CargoPlay).qk = function (i, force) {
    var r = this.of_1.p(i);
    var a = this.df_1.qk(i, force);
    if (a.equals(Tap_NO_getInstance()))
      return a;
    if (!a.equals(Tap_BOAT_getInstance()) && !a.equals(Tap_HOOK_getInstance())) {
      r.m19(1.8);
      if (a.equals(Tap_COVERED_getInstance())) {
        var indexedObject = this.cf_1.ml_1[i];
        var inductionVariable = 0;
        var last = indexedObject.length;
        while (inductionVariable < last) {
          var j = indexedObject[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (this.df_1.zi_1[j]) {
            this.of_1.p(j).a12_1 = 0.65;
            this.of_1.p(j).m19(1.6);
          }
        }
      }
      this.lf_1.n19(Cue_NO_getInstance(), r.h11_1[18], r.i11_1[18] + 0.3, r.j11_1[18], 0, a.equals(Tap_FROZEN_getInstance()) ? 1.0 : 0.0);
      return a;
    }
    this.lf_1.xl(Cue_LIFT_getInstance(), r.h11_1[18], r.i11_1[18], r.j11_1[18], r.g11_1);
    r.y11_1 = false;
    r.v11_1 = 0.0;
    var late = 0.0;
    var _iterator__ex2g4s = this.df_1.gj_1.f();
    while (_iterator__ex2g4s.g()) {
      var e = _iterator__ex2g4s.h();
      if (e[0] < 0) {
        var b = this.pf_1.p(e[2]);
        var tmp0 = this.sf_1[e[1]];
        // Inline function 'kotlin.math.max' call
        var b_0 = late;
        var t = Math.max(tmp0, b_0) + 0.3;
        var tmp = e[2];
        var tmp_0 = e[1];
        var tmp_1 = this.rf_1;
        // Inline function 'kotlin.math.max' call
        var b_1 = t - this.rf_1;
        var tmp$ret$1 = Math.max(0.0, b_1);
        // Inline function 'kotlin.floatArrayOf' call
        var tmp$ret$2 = new Float32Array([tmp, tmp_0, tmp_1 + tmp$ret$1]);
        this.yf_1.n(tmp$ret$2);
        this.lf_1.xl(Cue_TAP_getInstance());
        this.sf_1[e[1]] = t + 1.43;
        var n = e[3];
        b.m10_1 = 0.0;
        if (n >= 0) {
          // Inline function 'kotlin.floatArrayOf' call
          var tmp$ret$3 = new Float32Array([n, e[1], t + 0.7]);
          this.zf_1.n(tmp$ret$3);
        }
        late = t;
      } else if (e[2] >= 0) {
        var c = new Coil(this.cf_1.el_1[e[0]]);
        c.x12_1 = this.x14(e[2]);
        c.y12_1 = 0.58;
        c.z12_1 = 0.1;
        c.a13_1 = 1.0;
        c.k13_1 = 0.0;
        this.nf_1.n(c);
        while (this.qf_1.i() <= e[2]) {
          this.qf_1.n(null);
        }
        this.qf_1.e2(e[2], c);
        var far = send_0(this, this.of_1.p(e[0]), c, 0.0);
        this.wf_1.n(new Landing(c, this.of_1.p(e[0]), null, 0.0));
        var tmp0_0 = late;
        // Inline function 'kotlin.math.max' call
        var b_2 = this.rf_1 + far;
        late = Math.max(tmp0_0, b_2);
      } else {
        var b_3 = this.pf_1.p(target(this, e[1]));
        var tmp0_1 = this.qf_1;
        var tmp$ret$5;
        $l$block: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index = 0;
          var _iterator__ex2g4s_0 = tmp0_1.f();
          while (_iterator__ex2g4s_0.g()) {
            var item = _iterator__ex2g4s_0.h();
            if (!(item == null) && item.h13_1 == null && item.w12_1 === this.cf_1.el_1[e[0]] && !(this.of_1.p(e[0]) === r)) {
              tmp$ret$5 = index;
              break $l$block;
            }
            index = index + 1 | 0;
          }
          tmp$ret$5 = -1;
        }
        var h = tmp$ret$5;
        if (this.of_1.p(e[0]) === r) {
          var c_0 = stow(this, b_3, new Coil(r.g11_1));
          c_0.a13_1 = 1.0;
          c_0.k13_1 = 0.0;
          // Inline function 'kotlin.math.max' call
          var b_4 = this.sf_1[e[1]] - this.rf_1;
          var hold = Math.max(0.0, b_4);
          var far_0 = send_0(this, r, c_0, hold);
          this.wf_1.n(new Landing(c_0, r, b_3, 0.0));
          var tmp0_2 = late;
          // Inline function 'kotlin.math.max' call
          var b_5 = this.rf_1 + far_0 + hold;
          late = Math.max(tmp0_2, b_5);
        } else if (h >= 0) {
          var c_1 = ensureNotNull(this.qf_1.p(h));
          this.qf_1.e2(h, null);
          var tmp0_3 = this.sf_1[e[1]];
          // Inline function 'kotlin.math.max' call
          var b_6 = late;
          var at = Math.max(tmp0_3, b_6) - this.rf_1 + 0.05;
          stow(this, b_3, c_1);
          c_1.h13_1 = b_3;
          var tmp_2 = this.lz(e[1]) + c_1.i13_1;
          var tmp_3 = -2.9 + c_1.j13_1;
          // Inline function 'kotlin.math.max' call
          var tmp$ret$10 = Math.max(0.0, at);
          c_1.o19(tmp_2, 0.5, tmp_3, 0.42, tmp$ret$10);
          // Inline function 'kotlin.math.max' call
          var tmp$ret$11 = Math.max(0.0, at);
          this.wf_1.n(new Landing(c_1, null, b_3, tmp$ret$11 + 0.42));
          var tmp_4 = this.rf_1;
          // Inline function 'kotlin.math.max' call
          late = tmp_4 + Math.max(0.0, at) + 0.42;
        }
      }
    }
    settle(this, false);
    var inductionVariable_0 = 0;
    var last_0 = this.of_1.i() - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var j_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.df_1.zi_1[j_0]) {
          var o = this.of_1.p(j_0);
          if (o.y11_1 && this.df_1.q16(j_0)) {
            o.y11_1 = false;
            this.lf_1.n19(Cue_REVEAL_getInstance(), o.h11_1[18], o.i11_1[18], o.j11_1[18], o.g11_1, 0.6);
          }
          if (o.v11_1 > 0.5 && this.df_1.p16(j_0)) {
            o.v11_1 = 0.0;
            var inductionVariable_1 = 1;
            if (inductionVariable_1 <= 3)
              do {
                var s = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                this.lf_1.xl(Cue_THAW_getInstance(), o.h11_1[(imul(s, 36) / 4 | 0) - 1 | 0], o.i11_1[(imul(s, 36) / 4 | 0) - 1 | 0], o.j11_1[(imul(s, 36) / 4 | 0) - 1 | 0]);
              }
               while (inductionVariable_1 <= 3);
          } else if (o.v11_1 > 0.5) {
            this.lf_1.xl(Cue_ICE_STEP_getInstance(), o.h11_1[18], o.i11_1[18], o.j11_1[18]);
          }
          o.w11_1 = this.cf_1.jl_1[j_0] - this.df_1.aj_1 | 0;
        }
      }
       while (inductionVariable_0 <= last_0);
    return a;
  };
  protoOf(CargoPlay).ag = function (i, force, $super) {
    force = force === VOID ? false : force;
    return $super === VOID ? this.qk(i, force) : $super.qk.call(this, i, force);
  };
  protoOf(CargoPlay).pk = function () {
    this.df_1.pk();
    this.qf_1.n(null);
    var inductionVariable = 0;
    var last = this.qf_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var h = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_safe_receiver = this.qf_1.p(h);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          tmp0_safe_receiver.p19(this.x14(h), 0.58, 0.1, 0.25);
        }
      }
       while (inductionVariable <= last);
  };
  protoOf(CargoPlay).c16 = function (dt) {
    this.rf_1 = this.rf_1 + dt;
    this.xf_1.q19(dt);
    var _iterator__ex2g4s = this.of_1.f();
    while (_iterator__ex2g4s.g()) {
      var r = _iterator__ex2g4s.h();
      if (r.s11_1) {
        r.c16(dt);
      }
    }
    var _iterator__ex2g4s_0 = this.nf_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var c = _iterator__ex2g4s_0.h();
      c.r19(dt);
    }
    var _iterator__ex2g4s_1 = this.pf_1.f();
    while (_iterator__ex2g4s_1.g()) {
      var b = _iterator__ex2g4s_1.h();
      if (b.l10_1) {
        b.s19(dt, this.lf_1);
      }
    }
    var i = 0;
    while (i < this.wf_1.i()) {
      var m = this.wf_1.p(i);
      m.u16_1 = m.u16_1 - dt;
      var tmp;
      if (!(m.s16_1 == null)) {
        var tmp0_safe_receiver = m.s16_1.d12_1;
        var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a19_1;
        tmp = (tmp1_elvis_lhs == null ? 1.0 : tmp1_elvis_lhs) > 0.93;
      } else {
        tmp = m.u16_1 <= 0.0;
      }
      var here = tmp;
      if (here) {
        this.wf_1.l2(i);
        if (!(m.t16_1 == null)) {
          m.t16_1.t19();
          this.lf_1.n19(Cue_ABOARD_getInstance(), m.r16_1.x12_1, 1.0, m.r16_1.z12_1, m.r16_1.w12_1, m.t16_1.z10_1.i());
        } else {
          this.lf_1.xl(Cue_HOOK_getInstance(), m.r16_1.x12_1, m.r16_1.y12_1, m.r16_1.z12_1, m.r16_1.w12_1);
        }
      } else {
        i = i + 1 | 0;
      }
    }
    i = 0;
    while (i < this.yf_1.i()) {
      var a = this.yf_1.p(i);
      var tmp_0;
      if (this.rf_1 >= a[2]) {
        var tmp0 = this.wf_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.q();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s_2 = tmp0.f();
          while (_iterator__ex2g4s_2.g()) {
            var element = _iterator__ex2g4s_2.h();
            var tmp0_safe_receiver_0 = element.t16_1;
            if ((tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.b10_1) === numberToInt(a[0])) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }
        tmp_0 = tmp$ret$0;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        var b_0 = this.pf_1.p(numberToInt(a[0]));
        var tmp_2;
        var tmp0_0 = this.pf_1;
        var tmp$ret$2;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_3;
          if (isInterface(tmp0_0, Collection)) {
            tmp_3 = tmp0_0.q();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$2 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_3 = tmp0_0.f();
          while (_iterator__ex2g4s_3.g()) {
            var element_0 = _iterator__ex2g4s_3.h();
            if (!(element_0 === b_0) && element_0.l10_1 && !this.uf_1[element_0.b10_1]) {
              tmp$ret$2 = true;
              break $l$block_2;
            }
          }
          tmp$ret$2 = false;
        }
        if (tmp$ret$2) {
          tmp_2 = 0.0;
        } else {
          if (b_0.e10_1 < 0.0) {
            tmp_2 = -1.0;
          } else {
            tmp_2 = 1.0;
          }
        }
        b_0.u19(0.12, tmp_2);
        this.lf_1.n19(Cue_FULL_getInstance(), b_0.e10_1, 1.0, b_0.g10_1, b_0.c10_1, 3.0);
        this.yf_1.l2(i);
      } else {
        i = i + 1 | 0;
      }
    }
    i = 0;
    while (i < this.zf_1.i()) {
      var a_0 = this.zf_1.p(i);
      if (this.rf_1 >= a_0[2]) {
        var b_1 = this.pf_1.p(numberToInt(a_0[0]));
        this.tf_1[numberToInt(a_0[1])] = b_1.b10_1;
        this.uf_1[b_1.b10_1] = true;
        if (!b_1.l10_1) {
          b_1.l10_1 = true;
          b_1.v16(this.lz(numberToInt(a_0[1])), -2.9 - 8.0);
        }
        b_1.w16(this.lz(numberToInt(a_0[1])), -2.9, 0.7, VOID, true);
        this.zf_1.l2(i);
        queue(this, false);
      } else {
        i = i + 1 | 0;
      }
    }
    var tmp_4;
    if (this.df_1.ib() && this.wf_1.q() && this.yf_1.q()) {
      var tmp0_1 = this.of_1;
      var tmp$ret$4;
      $l$block_4: {
        // Inline function 'kotlin.collections.none' call
        var tmp_5;
        if (isInterface(tmp0_1, Collection)) {
          tmp_5 = tmp0_1.q();
        } else {
          tmp_5 = false;
        }
        if (tmp_5) {
          tmp$ret$4 = true;
          break $l$block_4;
        }
        var _iterator__ex2g4s_4 = tmp0_1.f();
        while (_iterator__ex2g4s_4.g()) {
          var element_1 = _iterator__ex2g4s_4.h();
          if (element_1.r14()) {
            tmp$ret$4 = false;
            break $l$block_4;
          }
        }
        tmp$ret$4 = true;
      }
      tmp_4 = tmp$ret$4;
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      if (this.vf_1 < 0.0)
        this.vf_1 = 0.0;
      this.vf_1 = this.vf_1 + dt;
    }
  };
  protoOf(CargoPlay).bf = function () {
    var tmp;
    if (this.wf_1.q() && this.yf_1.q()) {
      var tmp0 = this.of_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.s11_1 && element.r14()) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(CargoPlay).ze = function () {
    return this.vf_1 > 0.9;
  };
  protoOf(CargoPlay).af = function () {
    return this.bf() && this.zf_1.q() && this.df_1.af();
  };
  function dist($this, a, b) {
    var x = $this.c18_1.h11_1[a] - $this.c18_1.h11_1[b];
    var y = $this.c18_1.i11_1[a] - $this.c18_1.i11_1[b];
    var z = $this.c18_1.j11_1[a] - $this.c18_1.j11_1[b];
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = x * x + y * y + z * z;
    return Math.sqrt(x_0);
  }
  function pull($this, h) {
    var tmp0_safe_receiver = $this.d18_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x12_1;
    var cx = tmp1_elvis_lhs == null ? $this.e18_1 : tmp1_elvis_lhs;
    var tmp2_safe_receiver = $this.d18_1;
    var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.y12_1;
    var cy = tmp3_elvis_lhs == null ? $this.f18_1 : tmp3_elvis_lhs;
    var tmp4_safe_receiver = $this.d18_1;
    var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.z12_1;
    var cz = tmp5_elvis_lhs == null ? $this.g18_1 : tmp5_elvis_lhs;
    var tmp6_safe_receiver = $this.d18_1;
    var tmp7_elvis_lhs = tmp6_safe_receiver == null ? null : tmp6_safe_receiver.i();
    var size = tmp7_elvis_lhs == null ? 1.0 : tmp7_elvis_lhs;
    var v = coerceIn_0(($this.q18_1 - $this.o18_1) / $this.p18_1, 0.0, 1.0);
    var eaten = $this.d18_1 == null ? 0.0 : $this.l18_1 * v * (1.2 - 0.2 * v);
    $this.a19_1 = eaten / $this.l18_1;
    var hx = cx;
    var hy = cy + (!($this.d18_1 == null) ? 0.5 * size + 0.1 : 0.0);
    var hz = cz;
    if (!($this.d18_1 == null) && v > 0.0) {
      $this.d18_1.k13_1 = $this.a19_1;
      $this.d18_1.v19($this.a19_1, $this.b19_1);
      hx = mix(cx, $this.b19_1[0], 0.55);
      hz = mix(cz, $this.b19_1[2], 0.55);
      hy = hy - 0.3 * v * size;
    }
    if ($this.q18_1 < $this.o18_1) {
      var u = $this.q18_1 / $this.o18_1;
      var e = u * u * (1.5 - 0.5 * u);
      hx = mix($this.m18_1[0], hx, e);
      hz = mix($this.m18_1[2], hz, e);
      hy = mix($this.m18_1[1], hy, u) + $this.n18_1 * 4 * u * (1 - u);
    } else if ($this.d18_1 == null) {
      var far = v * v * 7.0;
      hz = hz - far;
    }
    var tmp0 = $this.j18_1 - 1 | 0;
    // Inline function 'kotlin.math.min' call
    var b = numberToInt(eaten / $this.k18_1);
    var k = Math.min(tmp0, b);
    // Inline function 'kotlin.math.max' call
    var b_0 = (k + 1 | 0) * $this.k18_1 - eaten;
    var rest = Math.max(0.02, b_0);
    var inductionVariable = 0;
    if (inductionVariable < k)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.c18_1.e12_1[i] = i === (k - 1 | 0) && !($this.d18_1 == null) ? 1.0 : 0.0;
        $this.c18_1.h11_1[i] = $this.b19_1[0];
        $this.c18_1.i11_1[i] = $this.b19_1[1];
        $this.c18_1.j11_1[i] = $this.b19_1[2];
      }
       while (inductionVariable < k);
    $this.c18_1.h11_1[k] = hx;
    $this.c18_1.i11_1[k] = hy;
    $this.c18_1.j11_1[k] = hz;
    $this.c18_1.f12_1 = k > 0 ? k * $this.k18_1 - dist($this, k - 1 | 0, k) : -eaten;
    var last = $this.j18_1 - 1 | 0;
    var inductionVariable_0 = k + 1 | 0;
    if (inductionVariable_0 <= last)
      $l$loop: do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        $this.u18_1[i_0] = $this.c18_1.h11_1[i_0];
        $this.v18_1[i_0] = $this.c18_1.i11_1[i_0];
        $this.w18_1[i_0] = $this.c18_1.j11_1[i_0];
        if (i_0 === last && $this.y18_1)
          continue $l$loop;
        var _array__4zh2yp = $this.s18_1;
        var _index_0__fvwizt = i_0;
        _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] - (!($this.d18_1 == null) && $this.c18_1.j11_1[i_0] < cz + 0.3 ? 2 * 40.0 : 40.0) * h;
        var _array__4zh2yp_0 = $this.c18_1.h11_1;
        var _index_0__fvwizt_0 = i_0;
        _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] + $this.r18_1[i_0] * h;
        var _array__4zh2yp_1 = $this.c18_1.i11_1;
        var _index_0__fvwizt_1 = i_0;
        _array__4zh2yp_1[_index_0__fvwizt_1] = _array__4zh2yp_1[_index_0__fvwizt_1] + $this.s18_1[i_0] * h;
        var _array__4zh2yp_2 = $this.c18_1.j11_1;
        var _index_0__fvwizt_2 = i_0;
        _array__4zh2yp_2[_index_0__fvwizt_2] = _array__4zh2yp_2[_index_0__fvwizt_2] + $this.t18_1[i_0] * h;
      }
       while (!(i_0 === last));
    fill_0($this.x18_1, 0.0);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 2)
      do {
        var index = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = k + 1 | 0;
        if (inductionVariable_2 <= last)
          $l$loop_1: do {
            var i_1 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            if (i_1 === last && $this.y18_1) {
              if (dist($this, i_1, i_1 - 1 | 0) < $this.k18_1 * 1.12)
                continue $l$loop_1;
              $this.y18_1 = false;
            }
            var d = dist($this, i_1, i_1 - 1 | 0);
            var want = i_1 === (k + 1 | 0) ? rest : $this.k18_1;
            if (d <= want)
              continue $l$loop_1;
            var f = want / d;
            var x = $this.c18_1.h11_1[i_1 - 1 | 0] + ($this.c18_1.h11_1[i_1] - $this.c18_1.h11_1[i_1 - 1 | 0]) * f;
            var y = $this.c18_1.i11_1[i_1 - 1 | 0] + ($this.c18_1.i11_1[i_1] - $this.c18_1.i11_1[i_1 - 1 | 0]) * f;
            var z = $this.c18_1.j11_1[i_1 - 1 | 0] + ($this.c18_1.j11_1[i_1] - $this.c18_1.j11_1[i_1 - 1 | 0]) * f;
            var _array__4zh2yp_3 = $this.x18_1;
            var _index_0__fvwizt_3 = imul(3, i_1);
            _array__4zh2yp_3[_index_0__fvwizt_3] = _array__4zh2yp_3[_index_0__fvwizt_3] + (x - $this.c18_1.h11_1[i_1]);
            var _array__4zh2yp_4 = $this.x18_1;
            var _index_0__fvwizt_4 = imul(3, i_1) + 1 | 0;
            _array__4zh2yp_4[_index_0__fvwizt_4] = _array__4zh2yp_4[_index_0__fvwizt_4] + (y - $this.c18_1.i11_1[i_1]);
            var _array__4zh2yp_5 = $this.x18_1;
            var _index_0__fvwizt_5 = imul(3, i_1) + 2 | 0;
            _array__4zh2yp_5[_index_0__fvwizt_5] = _array__4zh2yp_5[_index_0__fvwizt_5] + (z - $this.c18_1.j11_1[i_1]);
            $this.c18_1.h11_1[i_1] = x;
            $this.c18_1.i11_1[i_1] = y;
            $this.c18_1.j11_1[i_1] = z;
          }
           while (!(i_1 === last));
        var inductionVariable_3 = k + 1 | 0;
        if (inductionVariable_3 <= last)
          $l$loop_2: do {
            var i_2 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            if (i_2 === last && $this.y18_1)
              continue $l$loop_2;
            var g = $this.i18_1.w19($this.c18_1.h11_1[i_2], $this.c18_1.j11_1[i_2]);
            if ($this.c18_1.i11_1[i_2] < g) {
              // Inline function 'kotlin.math.min' call
              var b_1 = $this.c18_1.i11_1[i_2] + 9.0 * h + (g - $this.c18_1.i11_1[i_2]) * 0.35;
              var tmp$ret$4 = Math.min(g, b_1);
              $this.c18_1.i11_1[i_2] = tmp$ret$4;
            }
            if (!($this.d18_1 == null)) {
              var x_0 = $this.c18_1.h11_1[i_2] - cx;
              var z_0 = $this.c18_1.j11_1[i_2] - cz;
              if (z_0 < -0.55) {
                $this.c18_1.j11_1[i_2] = cz - 0.55;
              }
              if (z_0 < 0.0 && (x_0 > 1.0 || x_0 < -1.0)) {
                $this.c18_1.h11_1[i_2] = cx + (x_0 > 0.0 ? 1.0 : -1.0);
              }
            }
          }
           while (!(i_2 === last));
      }
       while (inductionVariable_1 < 2);
    var inductionVariable_4 = k + 1 | 0;
    if (inductionVariable_4 <= last)
      $l$loop_3: do {
        var i_3 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        if (i_3 === last && $this.y18_1)
          continue $l$loop_3;
        var lies = $this.c18_1.i11_1[i_3] < $this.i18_1.w19($this.c18_1.h11_1[i_3], $this.c18_1.j11_1[i_3]) + 0.03;
        var a = $this.d18_1 == null ? 0.98 : lies ? 0.7 : 0.88;
        $this.r18_1[i_3] = ($this.c18_1.h11_1[i_3] - $this.u18_1[i_3] - 0.88 * $this.x18_1[imul(3, i_3) + 3 | 0]) / h * a;
        $this.s18_1[i_3] = ($this.c18_1.i11_1[i_3] - $this.v18_1[i_3] - 0.88 * $this.x18_1[imul(3, i_3) + 4 | 0]) / h * 0.97;
        if (!($this.d18_1 == null) && $this.s18_1[i_3] > 0.0) {
          var _array__4zh2yp_6 = $this.s18_1;
          var _index_0__fvwizt_6 = i_3;
          _array__4zh2yp_6[_index_0__fvwizt_6] = _array__4zh2yp_6[_index_0__fvwizt_6] * (lies ? 0.0 : a);
        }
        $this.t18_1[i_3] = ($this.c18_1.j11_1[i_3] - $this.w18_1[i_3] - 0.88 * $this.x18_1[imul(3, i_3) + 5 | 0]) / h * a;
        // Inline function 'kotlin.math.sqrt' call
        var x_1 = $this.r18_1[i_3] * $this.r18_1[i_3] + $this.s18_1[i_3] * $this.s18_1[i_3] + $this.t18_1[i_3] * $this.t18_1[i_3];
        var s = Math.sqrt(x_1);
        if (s > 34.0) {
          var f_0 = 34.0 / s;
          var _array__4zh2yp_7 = $this.r18_1;
          var _index_0__fvwizt_7 = i_3;
          _array__4zh2yp_7[_index_0__fvwizt_7] = _array__4zh2yp_7[_index_0__fvwizt_7] * f_0;
          var _array__4zh2yp_8 = $this.s18_1;
          var _index_0__fvwizt_8 = i_3;
          _array__4zh2yp_8[_index_0__fvwizt_8] = _array__4zh2yp_8[_index_0__fvwizt_8] * f_0;
          var _array__4zh2yp_9 = $this.t18_1;
          var _index_0__fvwizt_9 = i_3;
          _array__4zh2yp_9[_index_0__fvwizt_9] = _array__4zh2yp_9[_index_0__fvwizt_9] * f_0;
        }
      }
       while (!(i_3 === last));
  }
  function Companion_20() {
    this.x19_1 = 40.0;
    this.y19_1 = 0.55;
    this.z19_1 = 1.0;
  }
  var Companion_instance_20;
  function Companion_getInstance_20() {
    return Companion_instance_20;
  }
  function Haul(l, coil, gx, gy, gz, wait, ground) {
    this.c18_1 = l;
    this.d18_1 = coil;
    this.e18_1 = gx;
    this.f18_1 = gy;
    this.g18_1 = gz;
    this.h18_1 = wait;
    this.i18_1 = ground;
    this.j18_1 = 36;
    this.m18_1 = new Float32Array(3);
    this.q18_1 = 0.0;
    this.r18_1 = new Float32Array(this.j18_1);
    this.s18_1 = new Float32Array(this.j18_1);
    this.t18_1 = new Float32Array(this.j18_1);
    this.u18_1 = new Float32Array(this.j18_1);
    this.v18_1 = new Float32Array(this.j18_1);
    this.w18_1 = new Float32Array(this.j18_1);
    this.x18_1 = new Float32Array(imul(3, this.j18_1) + 3 | 0);
    this.y18_1 = true;
    this.a19_1 = 0.0;
    this.z18_1 = hypot_0(this.c18_1.h11_1[0] - this.e18_1, this.c18_1.j11_1[0] - this.g18_1) < hypot_0(this.c18_1.h11_1[this.j18_1 - 1 | 0] - this.e18_1, this.c18_1.j11_1[this.j18_1 - 1 | 0] - this.g18_1);
    if (!this.z18_1) {
      reverse(this.c18_1.h11_1);
      reverse(this.c18_1.i11_1);
      reverse(this.c18_1.j11_1);
    }
    var s = new Float32Array(this.j18_1);
    var inductionVariable = 1;
    var last = this.j18_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        s[i] = s[i - 1 | 0] + dist(this, i - 1 | 0, i);
      }
       while (inductionVariable < last);
    var tmp = this;
    // Inline function 'kotlin.math.max' call
    var b = s[this.j18_1 - 1 | 0];
    tmp.l18_1 = Math.max(0.8, b);
    this.k18_1 = this.l18_1 / (this.j18_1 - 1 | 0);
    var tmp0 = this.c18_1.h11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.u18_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination, 0, 0, endIndex);
    var tmp0_0 = this.c18_1.i11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.v18_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.c18_1.j11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.w18_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_1, 0, 0, endIndex_1);
    var j = 1;
    var inductionVariable_0 = 1;
    var last_0 = this.j18_1 - 1 | 0;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d = s[this.j18_1 - 1 | 0] * i_0 / (this.j18_1 - 1 | 0);
        while (j < (this.j18_1 - 1 | 0) && s[j] < d) {
          j = j + 1 | 0;
        }
        var tmp_3 = d - s[j - 1 | 0];
        // Inline function 'kotlin.math.max' call
        var b_0 = s[j] - s[j - 1 | 0];
        var f = tmp_3 / Math.max(1.0E-5, b_0);
        this.c18_1.h11_1[i_0] = mix(this.u18_1[j - 1 | 0], this.u18_1[j], f);
        this.c18_1.i11_1[i_0] = mix(this.v18_1[j - 1 | 0], this.v18_1[j], f);
        this.c18_1.j11_1[i_0] = mix(this.w18_1[j - 1 | 0], this.w18_1[j], f);
      }
       while (inductionVariable_0 < last_0);
    this.m18_1[0] = this.c18_1.h11_1[0];
    this.m18_1[1] = this.c18_1.i11_1[0];
    this.m18_1[2] = this.c18_1.j11_1[0];
    var far = hypot_0(this.c18_1.h11_1[0] - this.e18_1, this.c18_1.j11_1[0] - this.g18_1);
    this.n18_1 = 0.3 + far * 0.05;
    this.o18_1 = 0.24 + far * 0.04;
    var tmp_4 = this;
    var tmp_5;
    if (this.d18_1 == null) {
      tmp_5 = 0.45;
    } else {
      var tmp_6 = 0.75 * this.l18_1 * this.o18_1;
      // Inline function 'kotlin.math.max' call
      var tmp$ret$17 = Math.max(0.8, far);
      tmp_5 = coerceIn_0(tmp_6 / tmp$ret$17, 0.42, 1.0);
    }
    tmp_4.p18_1 = tmp_5;
    this.b19_1 = new Float32Array(3);
  }
  protoOf(Haul).c19 = function () {
    return this.o18_1 + this.p18_1;
  };
  protoOf(Haul).a1a = function (dt) {
    if (this.h18_1 > 0.0) {
      this.h18_1 = this.h18_1 - dt;
      return false;
    }
    var steps = coerceIn(numberToInt(dt * 120.0 + 0.4), 1, 6);
    var h = dt / steps;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < steps)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.q18_1 = this.q18_1 + h;
        pull(this, h);
      }
       while (inductionVariable < steps);
    if (this.q18_1 < this.o18_1 + this.p18_1)
      return false;
    var tmp0_safe_receiver = this.d18_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.k13_1 = 1.0;
    }
    this.y18_1 = false;
    return true;
  };
  protoOf(Haul).b1a = function () {
    this.y18_1 = false;
  };
  function Companion_21() {
    this.c1a_1 = 0.2;
  }
  var Companion_instance_21;
  function Companion_getInstance_21() {
    return Companion_instance_21;
  }
  function Relief(x0, z0, x1, z1) {
    this.y16_1 = x0;
    this.z16_1 = z0;
    this.a17_1 = numberToInt((x1 - this.y16_1) / 0.2) + 2 | 0;
    this.b17_1 = numberToInt((z1 - this.z16_1) / 0.2) + 2 | 0;
    this.c17_1 = new Float32Array(imul(this.a17_1, this.b17_1));
  }
  protoOf(Relief).d17 = function (v) {
    var inductionVariable = 0;
    var last = this.b17_1;
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = this.a17_1;
        if (inductionVariable_0 < last_0)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            this.c17_1[imul(j, this.a17_1) + i | 0] = v(this.y16_1 + i * 0.2, this.z16_1 + j * 0.2);
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
  };
  protoOf(Relief).b18 = function (x, z, r, top) {
    // Inline function 'kotlin.math.max' call
    var b = numberToInt((x - r - this.y16_1) / 0.2);
    var i0 = Math.max(0, b);
    var tmp0 = this.a17_1 - 1 | 0;
    // Inline function 'kotlin.math.min' call
    var b_0 = numberToInt((x + r - this.y16_1) / 0.2) + 1 | 0;
    var i1 = Math.min(tmp0, b_0);
    // Inline function 'kotlin.math.max' call
    var b_1 = numberToInt((z - r - this.z16_1) / 0.2);
    var j0 = Math.max(0, b_1);
    var tmp0_0 = this.b17_1 - 1 | 0;
    // Inline function 'kotlin.math.min' call
    var b_2 = numberToInt((z + r - this.z16_1) / 0.2) + 1 | 0;
    var j1 = Math.min(tmp0_0, b_2);
    var inductionVariable = j0;
    if (inductionVariable <= j1)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = i0;
        if (inductionVariable_0 <= i1)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var u = this.y16_1 + i * 0.2 - x;
            var v = this.z16_1 + j * 0.2 - z;
            var d = (u * u + v * v) / (r * r);
            if (d < 1.0 && this.c17_1[imul(j, this.a17_1) + i | 0] < top) {
              var tmp = imul(j, this.a17_1) + i | 0;
              var tmp0_1 = this.c17_1[imul(j, this.a17_1) + i | 0];
              // Inline function 'kotlin.math.max' call
              var b_3 = mix(top, 0.635, d * d);
              var tmp$ret$4 = Math.max(tmp0_1, b_3);
              this.c17_1[tmp] = tmp$ret$4;
            }
          }
           while (!(i === i1));
      }
       while (!(j === j1));
  };
  protoOf(Relief).a18 = function (l, over) {
    var progression = step(until(0, 36), 1);
    var inductionVariable = progression.t_1;
    var last = progression.u_1;
    var step_0 = progression.v_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.b18(l.h11_1[i], l.j11_1[i], 0.42, l.i11_1[i] + over);
        if (i > 0) {
          this.b18((l.h11_1[i] + l.h11_1[i - 1 | 0]) / 2, (l.j11_1[i] + l.j11_1[i - 1 | 0]) / 2, 0.42, (l.i11_1[i] + l.i11_1[i - 1 | 0]) / 2 + over);
        }
      }
       while (!(i === last));
  };
  protoOf(Relief).w19 = function (x, z) {
    var u = coerceIn_0((x - this.y16_1) / 0.2, 0.0, this.a17_1 - 1.001);
    var v = coerceIn_0((z - this.z16_1) / 0.2, 0.0, this.b17_1 - 1.001);
    var i = numberToInt(u);
    var j = numberToInt(v);
    var a = imul(j, this.a17_1) + i | 0;
    return mix(mix(this.c17_1[a], this.c17_1[a + 1 | 0], u - i), mix(this.c17_1[a + this.a17_1 | 0], this.c17_1[(a + this.a17_1 | 0) + 1 | 0], u - i), v - j);
  };
  function next($this) {
    $this.dm_1 = add($this.dm_1, new Long(2135587861, -1640531527));
    return $this.dm_1;
  }
  function SplittableRandom(seed) {
    this.dm_1 = seed;
  }
  protoOf(SplittableRandom).d1a = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 30)), new Long(484763065, -1084733587));
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 27)), new Long(321982955, -1798288965));
    return bitwiseXor(z, shiftRightUnsigned(z, 31));
  };
  protoOf(SplittableRandom).k7 = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 33)), new Long(2039940597, 1655298541));
    return convertToInt(shiftRightUnsigned(multiply(bitwiseXor(z, shiftRightUnsigned(z, 28)), new Long(-930335309, -886779739)), 32));
  };
  protoOf(SplittableRandom).em = function (bound) {
    var r = this.k7();
    var m = bound - 1 | 0;
    if ((bound & m) === 0)
      return r & m;
    var u = r >>> 1 | 0;
    while (true) {
      r = u % bound | 0;
      if (((u + m | 0) - r | 0) >= 0)
        return r;
      u = this.k7() >>> 1 | 0;
    }
  };
  protoOf(SplittableRandom).lu = function () {
    var tmp0 = shiftRightUnsigned(this.d1a(), 11);
    // Inline function 'kotlin.Long.times' call
    var other = 1.1102230246251565E-16;
    return toNumber(tmp0) * other;
  };
  protoOf(SplittableRandom).iz = function () {
    return this.lu();
  };
  function ByteReader(d, at) {
    at = at === VOID ? 0 : at;
    this.e1a_1 = d;
    this.f1a_1 = at;
  }
  protoOf(ByteReader).g1a = function () {
    var _unary__edvuaz = this.f1a_1;
    this.f1a_1 = _unary__edvuaz + 1 | 0;
    return this.e1a_1[_unary__edvuaz] & 255;
  };
  protoOf(ByteReader).h1a = function () {
    return toShort(this.g1a() << 8 | this.g1a());
  };
  protoOf(ByteReader).i1a = function () {
    return this.h1a() & 65535;
  };
  var static_init_called_7;
  function static_init_7() {
    if (static_init_called_7)
      return Unit_instance;
    static_init_called_7 = true;
    Tap_NO_instance_0 = new Tap_0('NO', 0);
    Tap_LIFT_instance = new Tap_0('LIFT', 1);
    Tap_PUT_instance = new Tap_0('PUT', 2);
    Tap_BACK_instance = new Tap_0('BACK', 3);
    Tap_FROZEN_instance_0 = new Tap_0('FROZEN', 4);
    Tap_FIXED_instance = new Tap_0('FIXED', 5);
    Tap_SHORT_instance = new Tap_0('SHORT', 6);
    Tap_CUT_instance = new Tap_0('CUT', 7);
  }
  var Tap_NO_instance_0;
  var Tap_LIFT_instance;
  var Tap_PUT_instance;
  var Tap_BACK_instance;
  var Tap_FROZEN_instance_0;
  var Tap_FIXED_instance;
  var Tap_SHORT_instance;
  var Tap_CUT_instance;
  function copy($this, a, b) {
    $this.j1a_1[b] = $this.j1a_1[a];
    $this.k1a_1[b] = $this.k1a_1[a];
    $this.l1a_1[b] = $this.l1a_1[a];
    $this.m1a_1[b] = $this.m1a_1[a];
    $this.n1a_1[b] = $this.n1a_1[a];
    $this.o1a_1[b] = $this.o1a_1[a];
    $this.p1a_1[b] = $this.p1a_1[a];
  }
  function stand($this) {
    var n = 0;
    var _iterator__ex2g4s = $this.mg_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if (p.u13_1 && !p.r1a() && n < $this.ki_1.p17_1.length) {
        $this.ki_1.p17_1[n] = p.p13_1;
        $this.ki_1.q17_1[n] = p.r13_1;
        $this.ki_1.r17_1[n] = p.n13_1;
        n = n + 1 | 0;
      }
    }
    $this.ki_1.s17_1 = n;
    var tmp = $this.ki_1;
    var tmp_0;
    if ($this.li_1 < 0) {
      var tmp0 = $this.mg_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.q();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = tmp0.f();
        while (_iterator__ex2g4s_0.g()) {
          var element = _iterator__ex2g4s_0.h();
          if (element.r1a()) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp_0 = tmp$ret$0;
    } else {
      tmp_0 = false;
    }
    tmp.t17_1 = tmp_0;
  }
  function aboard($this, r) {
    var c = new Coil($this.bg_1.tj_1[r]);
    var s = $this.tg_1.a11_1.p($this.tg_1.z10_1.i());
    c.i13_1 = s[0];
    c.j13_1 = s[1];
    c.h13_1 = $this.tg_1;
    c.a13_1 = 0.0;
    c.b13_1 = s[2];
    $this.tg_1.z10_1.n(c);
    $this.kg_1.n(c);
    return c;
  }
  function Tap_0(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Step(q, hole) {
    this.yk_1 = q;
    this.zk_1 = hole;
  }
  function nudge($this, q) {
    var indexedObject = $this.bg_1.ek_1[q];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if ($this.cg_1.fb_1[r]) {
        $this.lg_1.p(r).m19(1.6);
      }
    }
  }
  function refused($this, q, i) {
    var o = $this.cg_1.eb_1[i];
    $this.jg_1.xl(Cue_NO_getInstance(), $this.jz(i), 0.5 + 0.4, $this.kz(i));
    var tmp;
    if (o >= 0 && $this.bg_1.wj_1[o]) {
      tmp = Tap_FIXED_getInstance();
    } else {
      if (o >= 0 && !$this.do(o)) {
        tmp = Tap_FROZEN_getInstance_0();
      } else {
        var tmp0 = $this.bg_1.ek_1[q];
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable = 0;
          var last = tmp0.length;
          while (inductionVariable < last) {
            var element = tmp0[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            if ($this.bg_1.zj_1[element] > 0) {
              tmp$ret$0 = true;
              break $l$block;
            }
          }
          tmp$ret$0 = false;
        }
        if (tmp$ret$0) {
          tmp = Tap_SHORT_getInstance();
        } else {
          tmp = Tap_NO_getInstance_0();
        }
      }
    }
    return tmp;
  }
  function look($this, i) {
    fill_2($this.ni_1, false);
    $this.oi_1 = false;
    var _iterator__ex2g4s = $this.lg_1.f();
    while (_iterator__ex2g4s.g()) {
      var r = _iterator__ex2g4s.h();
      r.u11_1 = 0.0;
    }
    var q = $this.li_1;
    if (q < 0)
      return Unit_instance;
    if (i < 0 || i === $this.cg_1.db_1[q]) {
      var indexedObject = $this.bg_1.ek_1[q];
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var r_0 = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.cg_1.fb_1[r_0])
          $this.lg_1.p(r_0).u11_1 = 0.08;
      }
      return Unit_instance;
    }
    var u = $this.cg_1.am();
    u.mb(q, i);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this.bg_1.ek_1[q];
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable_0 = 0;
    var last_0 = tmp0.length;
    while (inductionVariable_0 < last_0) {
      var element = tmp0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (u.fb_1[element]) {
        destination.n(element);
      }
    }
    var mine = destination;
    var tmp = $this;
    var tmp_0;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!mine.q()) {
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_1;
        if (isInterface(mine, Collection)) {
          tmp_1 = mine.q();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$4 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = mine.f();
        while (_iterator__ex2g4s_0.g()) {
          var element_0 = _iterator__ex2g4s_0.h();
          if (!(u.s1a(element_0) === 0)) {
            tmp$ret$4 = false;
            break $l$block_0;
          }
        }
        tmp$ret$4 = true;
      }
      tmp_0 = tmp$ret$4;
    } else {
      tmp_0 = false;
    }
    tmp.oi_1 = tmp_0;
    var _iterator__ex2g4s_1 = mine.f();
    while (_iterator__ex2g4s_1.g()) {
      var r_1 = _iterator__ex2g4s_1.h();
      $this.lg_1.p(r_1).u11_1 = $this.oi_1 ? 0.5 : 0.08;
      var inductionVariable_1 = 0;
      var last_1 = $this.ni_1.length - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var s = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (u.fb_1[s] && u.t1a(r_1, s)) {
            $this.ni_1[s] = true;
          }
        }
         while (inductionVariable_1 <= last_1);
    }
  }
  function put_4($this, i) {
    var q = $this.li_1;
    $this.li_1 = -1;
    $this.mi_1 = -1;
    var _iterator__ex2g4s = $this.vi_1.f();
    while (_iterator__ex2g4s.g()) {
      var a = _iterator__ex2g4s.h();
      var g = $this.mg_1.p(a.x1a_1);
      if (a.y1a_1 && hypot_0(g.d14_1 - $this.jz(i), g.e14_1 - $this.kz(i)) < 0.1) {
        a.w1a_1.b1a();
      }
    }
    $this.si_1.n($this.cg_1.am());
    var was = $this.cg_1.a1b();
    var from = $this.cg_1.db_1[q];
    var o = $this.cg_1.eb_1[i];
    $this.qi_1 = new Step(q, i);
    $this.cg_1.mb(q, i);
    $this.ri_1 = $this.cg_1.a1b() > was;
    $this.mg_1.p(q).b1b($this.jz(i), $this.kz(i));
    if (o >= 0) {
      $this.mg_1.p(o).b1b($this.jz(from), $this.kz(from));
      $this.jg_1.xl(Cue_SWAP_getInstance(), $this.jz(i), 0.5, $this.kz(i), $this.mg_1.p(o).o13_1);
    }
    if (o >= 0) {
      var tmp = $this.bg_1.dk_1[o];
      var _unary__edvuaz = $this.wg_1;
      $this.wg_1 = _unary__edvuaz + 1 | 0;
      $this.vg_1[tmp] = _unary__edvuaz;
    }
    var indexedObject = $this.bg_1.ek_1[q];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz_0 = $this.wg_1;
      $this.wg_1 = _unary__edvuaz_0 + 1 | 0;
      $this.vg_1[r] = _unary__edvuaz_0;
    }
    look($this, -1);
    after($this, 0.2);
    return Tap_PUT_getInstance();
  }
  function after($this, first) {
    var wait = first;
    var was = $this.cg_1.gb_1;
    $l$loop: while (true) {
      var l = $this.cg_1.c1b();
      // Inline function 'kotlin.collections.isEmpty' call
      if (l.length === 0)
        break $l$loop;
      var inductionVariable = 0;
      var last = l.length;
      while (inductionVariable < last) {
        var r = l[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        $this.cg_1.mj(r);
        // Inline function 'kotlin.floatArrayOf' call
        var tmp$ret$1 = new Float32Array([r, wait]);
        $this.yg_1.n(tmp$ret$1);
        wait = wait + 0.13;
      }
      wait = wait + 0.12;
    }
    $this.pi_1 = $this.cg_1.qm();
    if (!($this.cg_1.gb_1 === was)) {
      opened($this, was);
    }
  }
  function opened($this, was) {
    var inductionVariable = 0;
    var last = $this.fg_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var containsLower = was + 1 | 0;
        var containsUpper = $this.cg_1.gb_1;
        var containsArg = $this.bg_1.yj_1[i];
        if (containsLower <= containsArg ? containsArg <= containsUpper : false) {
          $this.xg_1[i] = 1.0;
          $this.jg_1.xl(Cue_UNLOCK_getInstance(), $this.jz(i), 0.5, $this.kz(i));
        }
      }
       while (inductionVariable < last);
  }
  function free($this, r) {
    var l = $this.lg_1.p(r);
    var mid = 18;
    $this.ah_1 = $this.ah_1 + 1 | 0;
    $this.jg_1.n19(Cue_FREE_getInstance(), l.h11_1[mid], l.i11_1[mid] + 0.2, l.j11_1[mid], l.g11_1, $this.ah_1);
    if ($this.pm()) {
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([$this.bg_1.rj_1[r], $this.bg_1.sj_1[r]]);
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var q = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.cg_1.db_1[q] < 0) {
          $this.mg_1.p(q).d1b(0.0);
        }
      }
      l.d12_1 = new Haul(l, null, l.h11_1[0] * 1.3, 0.9, -2.2, 0.0, relief($this, r));
      return Unit_instance;
    }
    var c = aboard($this, r);
    c.a13_1 = c.b13_1;
    c.k13_1 = 0.0;
    c.x12_1 = $this.tg_1.e10_1 + c.i13_1 * $this.tg_1.k10_1;
    c.z12_1 = $this.tg_1.g10_1 + c.j13_1 * $this.tg_1.k10_1;
    c.y12_1 = $this.tg_1.u12(c.i13_1, c.j13_1);
    var h = new Haul(l, c, c.x12_1, c.y12_1, c.z12_1, 0.03, relief($this, r));
    l.d12_1 = h;
    $this.mg_1.p(h.z18_1 ? $this.bg_1.rj_1[r] : $this.bg_1.sj_1[r]).d1b(0.0);
    $this.vi_1.n(new Landing_0(c, l, h, h.z18_1 ? $this.bg_1.sj_1[r] : $this.bg_1.rj_1[r]));
  }
  function Landing_0(c, l, haul, far) {
    this.u1a_1 = c;
    this.v1a_1 = l;
    this.w1a_1 = haul;
    this.x1a_1 = far;
    this.y1a_1 = true;
    this.z1a_1 = false;
  }
  function relief($this, r) {
    var g = new Relief(-$this.gg_1 - 1.5, -2.35 - 2.5, $this.gg_1 + 1.5, $this.hg_1 + 1.0);
    var s = $this.tg_1.k10_1;
    g.d17(KnotPlay$relief$lambda($this, s));
    var _iterator__ex2g4s = $this.mg_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if (p.u13_1 && !(p.n13_1 === $this.bg_1.rj_1[r]) && !(p.n13_1 === $this.bg_1.sj_1[r]) && !p.g14_1) {
        g.b18(p.p13_1, p.r13_1, 0.45, 0.5 + 0.72 + 0.135);
      }
    }
    var _iterator__ex2g4s_0 = $this.lg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var l = _iterator__ex2g4s_0.h();
      if (!(l.f11_1 === r) && l.s11_1 && !l.r14()) {
        g.a18(l, $this.ki_1.h17_1);
      }
    }
    return g;
  }
  function shape($this) {
    var now = new Long(17, 0);
    var _iterator__ex2g4s = $this.mg_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      // Inline function 'kotlin.Long.times' call
      var this_0 = now;
      var tmp0 = multiply(this_0, fromInt(31));
      // Inline function 'kotlin.Long.plus' call
      var other = toRawBits(p.p13_1);
      // Inline function 'kotlin.Long.times' call
      var this_1 = add(tmp0, fromInt(other));
      var tmp0_0 = multiply(this_1, fromInt(31));
      // Inline function 'kotlin.Long.plus' call
      var other_0 = toRawBits(p.q13_1);
      // Inline function 'kotlin.Long.times' call
      var this_2 = add(tmp0_0, fromInt(other_0));
      var tmp0_1 = multiply(this_2, fromInt(31));
      // Inline function 'kotlin.Long.plus' call
      var other_1 = toRawBits(p.r13_1);
      // Inline function 'kotlin.Long.times' call
      var this_3 = add(tmp0_1, fromInt(other_1));
      var tmp0_2 = multiply(this_3, fromInt(31));
      // Inline function 'kotlin.Long.plus' call
      var other_2 = p.u13_1 ? toRawBits(p.t13_1) : 0;
      var tmp0_3 = add(tmp0_2, fromInt(other_2));
      // Inline function 'kotlin.Long.plus' call
      var other_3 = p.r1a() ? 1 : 0;
      now = add(tmp0_3, fromInt(other_3));
    }
    var inductionVariable = 0;
    var last = $this.lg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var l = $this.lg_1.p(r);
        // Inline function 'kotlin.Long.times' call
        var this_4 = now;
        var tmp0_4 = multiply(this_4, fromInt(31));
        // Inline function 'kotlin.Long.plus' call
        var other_4 = l.s11_1 ? 1 : 0;
        var tmp0_5 = add(tmp0_4, fromInt(other_4));
        // Inline function 'kotlin.Long.plus' call
        var other_5 = l.r14() ? 2 : 0;
        var tmp0_6 = add(tmp0_5, fromInt(other_5));
        // Inline function 'kotlin.Long.plus' call
        var other_6 = $this.cg_1.fb_1[r] ? 4 : 0;
        var tmp$ret$12 = add(tmp0_6, fromInt(other_6));
        now = add(tmp$ret$12, multiply(numberToLong($this.vg_1[r]), new Long(8, 0)));
      }
       while (inductionVariable <= last);
    var indexedObject = $this.cg_1.cb_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_0 < last_0) {
      var v = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      // Inline function 'kotlin.Long.times' call
      var this_5 = now;
      // Inline function 'kotlin.Long.plus' call
      var this_6 = multiply(this_5, fromInt(31));
      now = add(this_6, fromInt(v));
    }
    if (equalsLong(now, $this.uh_1))
      return Unit_instance;
    $this.uh_1 = now;
    var n = 36;
    join($this);
    var inductionVariable_1 = 0;
    var last_1 = $this.lg_1.i() - 1 | 0;
    if (inductionVariable_1 <= last_1)
      $l$loop_0: do {
        var r_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var l_0 = $this.lg_1.p(r_0);
        if (!l_0.s11_1 || l_0.r14())
          continue $l$loop_0;
        var a = $this.mg_1.p($this.bg_1.rj_1[r_0]);
        var b = $this.mg_1.p($this.bg_1.sj_1[r_0]);
        var ay = a.q13_1 + 0.36;
        var by = b.q13_1 + 0.36;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!$this.hh_1[r_0].q()) {
          through($this, r_0, a, b, ay, by);
          $this.bh_1[r_0] = true;
          continue $l$loop_0;
        }
        var len = hypot_0(a.p13_1 - b.p13_1, a.r13_1 - b.r13_1);
        // Inline function 'kotlin.math.min' call
        var b_0 = len * 0.06;
        var sag = 0.12 + Math.min(0.3, b_0);
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < n)
          do {
            var i = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var u = i / (n - 1.0);
            l_0.n11_1[i] = mix(a.p13_1, b.p13_1, u);
            l_0.p11_1[i] = mix(a.r13_1, b.r13_1, u);
            // Inline function 'kotlin.math.max' call
            var b_1 = mix(ay, by, u) - sag * 4 * u * (1 - u);
            var tmp$ret$17 = Math.max(0.635, b_1);
            l_0.o11_1[i] = tmp$ret$17;
          }
           while (inductionVariable_2 < n);
        $this.bh_1[r_0] = around($this, r_0, a, b, len);
      }
       while (inductionVariable_1 <= last_1);
    if (!$this.pm()) {
      var inductionVariable_3 = 0;
      var last_2 = $this.lg_1.i() - 1 | 0;
      if (inductionVariable_3 <= last_2)
        do {
          var r_1 = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          if ($this.lg_1.p(r_1).s11_1) {
            frame($this, r_1);
          }
        }
         while (inductionVariable_3 <= last_2);
      var inductionVariable_4 = 0;
      var last_3 = $this.lg_1.i() - 1 | 0;
      if (inductionVariable_4 <= last_3)
        do {
          var r_2 = inductionVariable_4;
          inductionVariable_4 = inductionVariable_4 + 1 | 0;
          if ($this.lg_1.p(r_2).s11_1 && !$this.lg_1.p(r_2).r14()) {
            slacken($this, r_2);
          }
        }
         while (inductionVariable_4 <= last_3);
    }
    pile($this, -1);
    if (!$this.pm()) {
      $this.oh_1.r3();
      fill($this.nh_1, 0);
      var tmp0_7 = $this.mg_1;
      var tmp$ret$18;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp;
        if (isInterface(tmp0_7, Collection)) {
          tmp = tmp0_7.q();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$18 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = tmp0_7.f();
        while (_iterator__ex2g4s_0.g()) {
          var element = _iterator__ex2g4s_0.h();
          if (element.u13_1 && element.r1a()) {
            tmp$ret$18 = false;
            break $l$block_0;
          }
        }
        tmp$ret$18 = true;
      }
      var rest = tmp$ret$18;
      var round = 0;
      $l$loop_2: while (true) {
        var _unary__edvuaz = round;
        round = _unary__edvuaz + 1 | 0;
        if (!(_unary__edvuaz < 24)) {
          break $l$loop_2;
        }
        var r_3 = untwine($this, rest && round < 18);
        if (r_3 < 0)
          break $l$loop_2;
        var _array__4zh2yp = $this.nh_1;
        _array__4zh2yp[r_3] = _array__4zh2yp[r_3] + 1 | 0;
        pile($this, r_3);
      }
    }
    var tmp_0;
    if (!$this.pm()) {
      var tmp0_8 = $this.mg_1;
      var tmp$ret$20;
      $l$block_2: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(tmp0_8, Collection)) {
          tmp_1 = tmp0_8.q();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$20 = true;
          break $l$block_2;
        }
        var _iterator__ex2g4s_1 = tmp0_8.f();
        while (_iterator__ex2g4s_1.g()) {
          var element_0 = _iterator__ex2g4s_1.h();
          if (element_0.u13_1 && element_0.r1a()) {
            tmp$ret$20 = false;
            break $l$block_2;
          }
        }
        tmp$ret$20 = true;
      }
      tmp_0 = tmp$ret$20;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      loosen($this);
    }
    var _iterator__ex2g4s_2 = $this.ih_1.f();
    while (_iterator__ex2g4s_2.g()) {
      var l_1 = _iterator__ex2g4s_2.h();
      var _iterator__ex2g4s_3 = $this.ih_1.f();
      while (_iterator__ex2g4s_3.g()) {
        var o = _iterator__ex2g4s_3.h();
        if (o.f1b_1 === l_1.e1b_1) {
          var p_0 = $this.lg_1.p(l_1.e1b_1);
          var i_0 = coerceIn(numberToInt(l_1.g1b_1), 0, n - 2 | 0);
          var j = coerceIn(numberToInt(o.h1b_1), 0, n - 2 | 0);
          var tmp_2 = l_1;
          var tmp0_9 = l_1.i1b_1;
          // Inline function 'kotlin.math.max' call
          var b_2 = 0.92 * hypot_0(mix(p_0.n11_1[i_0], p_0.n11_1[i_0 + 1 | 0], l_1.g1b_1 - i_0) - mix(p_0.n11_1[j], p_0.n11_1[j + 1 | 0], o.h1b_1 - j), mix(p_0.p11_1[i_0], p_0.p11_1[i_0 + 1 | 0], l_1.g1b_1 - i_0) - mix(p_0.p11_1[j], p_0.p11_1[j + 1 | 0], o.h1b_1 - j));
          // Inline function 'kotlin.math.min' call
          var b_3 = Math.max(0.26, b_2);
          tmp_2.i1b_1 = Math.min(tmp0_9, b_3);
        }
      }
    }
    var pass = 0;
    var done = false;
    $l$loop_3: while (true) {
      var tmp_3;
      if (!done) {
        var _unary__edvuaz_0 = pass;
        pass = _unary__edvuaz_0 + 1 | 0;
        tmp_3 = _unary__edvuaz_0 < 16;
      } else {
        tmp_3 = false;
      }
      if (!tmp_3) {
        break $l$loop_3;
      }
      done = true;
      var _iterator__ex2g4s_4 = $this.ih_1.f();
      while (_iterator__ex2g4s_4.g()) {
        var l_2 = _iterator__ex2g4s_4.h();
        if (raise($this, l_2, pass > 6))
          done = false;
      }
    }
    var plain = $this.ih_1.i();
    windings($this);
    $l$loop_4: while (true) {
      var tmp_4;
      if (!done) {
        var _unary__edvuaz_1 = pass;
        pass = _unary__edvuaz_1 + 1 | 0;
        tmp_4 = _unary__edvuaz_1 < 90;
      } else {
        tmp_4 = false;
      }
      if (!tmp_4) {
        break $l$loop_4;
      }
      done = true;
      var _iterator__ex2g4s_5 = $this.ih_1.f();
      while (_iterator__ex2g4s_5.g()) {
        var l_3 = _iterator__ex2g4s_5.h();
        if (part_1($this, l_3, 0.135))
          done = false;
      }
    }
    if (!$this.pm()) {
      var good = done;
      if (good) {
        var inductionVariable_5 = 0;
        var last_4 = $this.lg_1.i() - 1 | 0;
        if (inductionVariable_5 <= last_4)
          do {
            var r_4 = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            var tmp0_10 = $this.lg_1.p(r_4).o11_1;
            var tmp2 = $this.sg_1;
            // Inline function 'kotlin.collections.copyInto' call
            var destinationOffset = imul(r_4, n);
            var endIndex = tmp0_10.length;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp_5 = tmp0_10;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            arrayCopy(tmp_5, tmp2, destinationOffset, 0, endIndex);
          }
           while (inductionVariable_5 <= last_4);
      }
      // Inline function 'kotlin.repeat' call
      var inductionVariable_6 = 0;
      if (inductionVariable_6 < 5)
        do {
          var index = inductionVariable_6;
          inductionVariable_6 = inductionVariable_6 + 1 | 0;
          var inductionVariable_7 = 0;
          var last_5 = $this.lg_1.i() - 1 | 0;
          if (inductionVariable_7 <= last_5)
            $l$loop_5: do {
              var r_5 = inductionVariable_7;
              inductionVariable_7 = inductionVariable_7 + 1 | 0;
              var l_4 = $this.lg_1.p(r_5);
              if (!l_4.s11_1 || l_4.r14())
                continue $l$loop_5;
              var was = l_4.o11_1[0];
              var inductionVariable_8 = 1;
              var last_6 = n - 1 | 0;
              if (inductionVariable_8 < last_6)
                do {
                  var i_1 = inductionVariable_8;
                  inductionVariable_8 = inductionVariable_8 + 1 | 0;
                  var y = l_4.o11_1[i_1];
                  if (wound($this, r_5, i_1) == null) {
                    // Inline function 'kotlin.math.min' call
                    var tmp0_11 = Math.min(y, 0.635);
                    // Inline function 'kotlin.math.max' call
                    var b_4 = mix(y, (was + l_4.o11_1[i_1 + 1 | 0]) / 2, 0.6);
                    var tmp$ret$32 = Math.max(tmp0_11, b_4);
                    l_4.o11_1[i_1] = tmp$ret$32;
                  }
                  was = y;
                }
                 while (inductionVariable_8 < last_6);
            }
             while (inductionVariable_7 <= last_5);
          var _iterator__ex2g4s_6 = $this.ih_1.f();
          while (_iterator__ex2g4s_6.g()) {
            var l_5 = _iterator__ex2g4s_6.h();
            part_1($this, l_5, 1.75 * 0.135);
          }
        }
         while (inductionVariable_6 < 5);
      pass = 0;
      done = false;
      $l$loop_6: while (true) {
        var tmp_6;
        if (!done) {
          var _unary__edvuaz_2 = pass;
          pass = _unary__edvuaz_2 + 1 | 0;
          tmp_6 = _unary__edvuaz_2 < 40;
        } else {
          tmp_6 = false;
        }
        if (!tmp_6) {
          break $l$loop_6;
        }
        done = true;
        var _iterator__ex2g4s_7 = $this.ih_1.f();
        while (_iterator__ex2g4s_7.g()) {
          var l_6 = _iterator__ex2g4s_7.h();
          if (part_1($this, l_6, 0.8 * 0.135))
            done = false;
        }
      }
      if (good && !done) {
        var inductionVariable_9 = 0;
        var last_7 = $this.lg_1.i() - 1 | 0;
        if (inductionVariable_9 <= last_7)
          do {
            var r_6 = inductionVariable_9;
            inductionVariable_9 = inductionVariable_9 + 1 | 0;
            var tmp0_12 = $this.sg_1;
            var tmp2_0 = $this.lg_1.p(r_6).o11_1;
            var tmp6 = imul(r_6, n);
            // Inline function 'kotlin.collections.copyInto' call
            var endIndex_0 = imul(r_6, n) + n | 0;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp_7 = tmp0_12;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            arrayCopy(tmp_7, tmp2_0, 0, tmp6, endIndex_0);
          }
           while (inductionVariable_9 <= last_7);
      }
    }
    var tmp_8;
    var tmp_9;
    var tmp_10;
    if (!done) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_10 = !$this.ih_1.q();
    } else {
      tmp_10 = false;
    }
    if (tmp_10) {
      tmp_9 = !level($this, 0.8 * 0.135, 60);
    } else {
      tmp_9 = false;
    }
    if (tmp_9) {
      tmp_8 = !level($this, 0.4 * 0.135, 60);
    } else {
      tmp_8 = false;
    }
    if (tmp_8) {
      level($this, 0.1 * 0.135, 90);
    }
    var tmp0_13 = $this.mg_1;
    var tmp$ret$39;
    $l$block_4: {
      // Inline function 'kotlin.collections.none' call
      var tmp_11;
      if (isInterface(tmp0_13, Collection)) {
        tmp_11 = tmp0_13.q();
      } else {
        tmp_11 = false;
      }
      if (tmp_11) {
        tmp$ret$39 = true;
        break $l$block_4;
      }
      var _iterator__ex2g4s_8 = tmp0_13.f();
      while (_iterator__ex2g4s_8.g()) {
        var element_1 = _iterator__ex2g4s_8.h();
        if (element_1.u13_1 && element_1.r1a()) {
          tmp$ret$39 = false;
          break $l$block_4;
        }
      }
      tmp$ret$39 = true;
    }
    if (tmp$ret$39) {
      var inductionVariable_10 = 0;
      var last_8 = $this.lg_1.i() - 1 | 0;
      if (inductionVariable_10 <= last_8)
        do {
          var r_7 = inductionVariable_10;
          inductionVariable_10 = inductionVariable_10 + 1 | 0;
          if ($this.lg_1.p(r_7).v11_1 > 0.5) {
            tag($this, r_7);
          }
        }
         while (inductionVariable_10 <= last_8);
    }
    order($this);
    while ($this.ih_1.i() > plain) {
      $this.ih_1.l2($this.ih_1.i() - 1 | 0);
    }
    var _iterator__ex2g4s_9 = $this.lg_1.f();
    while (_iterator__ex2g4s_9.g()) {
      var l_7 = _iterator__ex2g4s_9.h();
      if (l_7.s11_1 && !l_7.r14()) {
        l_7.j1b();
      }
    }
  }
  function loosen($this) {
    var n = 36;
    var round = 0;
    var kept = false;
    var count = $this.ih_1.i();
    $l$loop_3: while (true) {
      var _unary__edvuaz = round;
      round = _unary__edvuaz + 1 | 0;
      if (!(_unary__edvuaz < 5)) {
        break $l$loop_3;
      }
      var found = false;
      var _iterator__ex2g4s = $this.ih_1.f();
      while (_iterator__ex2g4s.g()) {
        var a = _iterator__ex2g4s.h();
        var _iterator__ex2g4s_0 = $this.ih_1.f();
        $l$loop_0: while (_iterator__ex2g4s_0.g()) {
          var b = _iterator__ex2g4s_0.h();
          if (!(b.e1b_1 === a.f1b_1) || b.f1b_1 === a.e1b_1)
            continue $l$loop_0;
          var _iterator__ex2g4s_1 = $this.ih_1.f();
          $l$loop_2: while (_iterator__ex2g4s_1.g()) {
            var c = _iterator__ex2g4s_1.h();
            if (!(c.e1b_1 === b.f1b_1) || !(c.f1b_1 === a.e1b_1) || a.e1b_1 > b.e1b_1 || a.e1b_1 > c.e1b_1)
              continue $l$loop_2;
            place_2($this, a, $this.ng_1);
            place_2($this, b, $this.og_1);
            place_2($this, c, $this.pg_1);
            var u = hypot_0($this.ng_1[0] - $this.og_1[0], $this.ng_1[1] - $this.og_1[1]);
            var v = hypot_0($this.og_1[0] - $this.pg_1[0], $this.og_1[1] - $this.pg_1[1]);
            var w = hypot_0($this.pg_1[0] - $this.ng_1[0], $this.pg_1[1] - $this.ng_1[1]);
            var tmp;
            // Inline function 'kotlin.math.min' call
            // Inline function 'kotlin.math.min' call
            var b_0 = Math.min(v, w);
            if (Math.min(u, b_0) >= 0.66 * 0.93) {
              tmp = true;
            } else {
              // Inline function 'kotlin.math.max' call
              // Inline function 'kotlin.math.max' call
              var b_1 = Math.max(v, w);
              tmp = Math.max(u, b_1) > 1.6;
            }
            if (tmp)
              continue $l$loop_2;
            if (!kept) {
              kept = true;
              var inductionVariable = 0;
              var last = $this.lg_1.i() - 1 | 0;
              if (inductionVariable <= last)
                do {
                  var r = inductionVariable;
                  inductionVariable = inductionVariable + 1 | 0;
                  var tmp0 = $this.lg_1.p(r).n11_1;
                  var tmp2 = $this.qg_1;
                  // Inline function 'kotlin.collections.copyInto' call
                  var destinationOffset = imul(r, n);
                  var endIndex = tmp0.length;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_0 = tmp0;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  arrayCopy(tmp_0, tmp2, destinationOffset, 0, endIndex);
                  var tmp0_0 = $this.lg_1.p(r).p11_1;
                  var tmp2_0 = $this.rg_1;
                  // Inline function 'kotlin.collections.copyInto' call
                  var destinationOffset_0 = imul(r, n);
                  var endIndex_0 = tmp0_0.length;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_1 = tmp0_0;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  arrayCopy(tmp_1, tmp2_0, destinationOffset_0, 0, endIndex_0);
                }
                 while (inductionVariable <= last);
            }
            if (yield_0($this, a.e1b_1, (a.g1b_1 + c.h1b_1) / 2, $this.og_1))
              found = true;
            if (yield_0($this, b.e1b_1, (b.g1b_1 + a.h1b_1) / 2, $this.pg_1))
              found = true;
            if (yield_0($this, c.e1b_1, (c.g1b_1 + b.h1b_1) / 2, $this.ng_1))
              found = true;
          }
        }
      }
      if (!found)
        break $l$loop_3;
      pile($this, -1);
    }
    if (kept) {
      var back = false;
      var inductionVariable_0 = 0;
      var last_0 = $this.lg_1.i() - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var r_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if ($this.lg_1.p(r_0).s11_1 && !$this.lg_1.p(r_0).r14() && swept($this, r_0)) {
            back = true;
            var tmp0_1 = $this.qg_1;
            var tmp2_1 = $this.lg_1.p(r_0).n11_1;
            var tmp6 = imul(r_0, n);
            // Inline function 'kotlin.collections.copyInto' call
            var endIndex_1 = imul(r_0, n) + n | 0;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp_2 = tmp0_1;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            arrayCopy(tmp_2, tmp2_1, 0, tmp6, endIndex_1);
            var tmp0_2 = $this.rg_1;
            var tmp2_2 = $this.lg_1.p(r_0).p11_1;
            var tmp6_0 = imul(r_0, n);
            // Inline function 'kotlin.collections.copyInto' call
            var endIndex_2 = imul(r_0, n) + n | 0;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp_3 = tmp0_2;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            arrayCopy(tmp_3, tmp2_2, 0, tmp6_0, endIndex_2);
            frame($this, r_0);
          }
        }
         while (inductionVariable_0 <= last_0);
      if (back) {
        pile($this, -1);
      }
    }
    if (kept && !($this.ih_1.i() === count)) {
      var inductionVariable_1 = 0;
      var last_1 = $this.lg_1.i() - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var r_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp0_3 = $this.qg_1;
          var tmp2_3 = $this.lg_1.p(r_1).n11_1;
          var tmp6_1 = imul(r_1, n);
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_3 = imul(r_1, n) + n | 0;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_4 = tmp0_3;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(tmp_4, tmp2_3, 0, tmp6_1, endIndex_3);
          var tmp0_4 = $this.rg_1;
          var tmp2_4 = $this.lg_1.p(r_1).p11_1;
          var tmp6_2 = imul(r_1, n);
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_4 = imul(r_1, n) + n | 0;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_5 = tmp0_4;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(tmp_5, tmp2_4, 0, tmp6_2, endIndex_4);
          if ($this.lg_1.p(r_1).s11_1) {
            frame($this, r_1);
          }
        }
         while (inductionVariable_1 <= last_1);
      pile($this, -1);
    }
  }
  function swept($this, r) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var _iterator__ex2g4s = $this.mg_1.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var g = _iterator__ex2g4s.h();
      if (!g.u13_1 || g.n13_1 === $this.bg_1.rj_1[r] || g.n13_1 === $this.bg_1.sj_1[r])
        continue $l$loop;
      var inductionVariable = 0;
      var last = n - 1 | 0;
      if (inductionVariable < last)
        $l$loop_0: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var o = imul(r, n) + i | 0;
          // Inline function 'kotlin.math.abs' call
          var x = l.n11_1[i] - $this.qg_1[o];
          var tmp = Math.abs(x);
          // Inline function 'kotlin.math.abs' call
          var x_0 = l.p11_1[i] - $this.rg_1[o];
          var tmp_0 = tmp + Math.abs(x_0);
          // Inline function 'kotlin.math.abs' call
          var x_1 = l.n11_1[i + 1 | 0] - $this.qg_1[o + 1 | 0];
          var tmp_1 = tmp_0 + Math.abs(x_1);
          // Inline function 'kotlin.math.abs' call
          var x_2 = l.p11_1[i + 1 | 0] - $this.rg_1[o + 1 | 0];
          if (tmp_1 + Math.abs(x_2) < 1.0E-4)
            continue $l$loop_0;
          if (inside_0($this, g, $this.qg_1[o], $this.rg_1[o], $this.qg_1[o + 1 | 0], $this.rg_1[o + 1 | 0], l.n11_1[i], l.p11_1[i]) || inside_0($this, g, $this.qg_1[o + 1 | 0], $this.rg_1[o + 1 | 0], l.n11_1[i + 1 | 0], l.p11_1[i + 1 | 0], l.n11_1[i], l.p11_1[i]))
            return true;
        }
         while (inductionVariable < last);
    }
    return false;
  }
  function inside_0($this, g, ax, az, bx, bz, cx, cz) {
    var u = (bx - ax) * (g.r13_1 - az) - (bz - az) * (g.p13_1 - ax);
    var v = (cx - bx) * (g.r13_1 - bz) - (cz - bz) * (g.p13_1 - bx);
    var w = (ax - cx) * (g.r13_1 - cz) - (az - cz) * (g.p13_1 - cx);
    return u >= 0.0 && v >= 0.0 && w >= 0.0 || (u <= 0.0 && v <= 0.0 && w <= 0.0);
  }
  function place_2($this, c, out) {
    var l = $this.lg_1.p(c.e1b_1);
    var i = coerceIn(numberToInt(c.g1b_1), 0, 34);
    out[0] = mix(l.n11_1[i], l.n11_1[i + 1 | 0], c.g1b_1 - i);
    out[1] = mix(l.p11_1[i], l.p11_1[i + 1 | 0], c.g1b_1 - i);
  }
  function yield_0($this, r, at, p) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var m = coerceIn(numberToInt(at), 1, n - 3 | 0);
    var f = at - m;
    var qx = mix(l.n11_1[m], l.n11_1[m + 1 | 0], f);
    var qz = mix(l.p11_1[m], l.p11_1[m + 1 | 0], f);
    var x = l.p11_1[m + 1 | 0] - l.p11_1[m];
    var z = -(l.n11_1[m + 1 | 0] - l.n11_1[m]);
    // Inline function 'kotlin.math.max' call
    var b = hypot_0(x, z);
    var g = Math.max(1.0E-4, b);
    x = x / g;
    z = z / g;
    var d = (qx - p[0]) * x + (qz - p[1]) * z;
    if (d < 0.0) {
      x = -x;
      z = -z;
      d = -d;
    }
    // Inline function 'kotlin.math.min' call
    var b_0 = (0.66 * 0.87 - d) * 0.4;
    var by = Math.min(0.12, b_0);
    if (by < 0.004)
      return false;
    var any = false;
    var s = 0.0;
    var w = 1.15;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var way = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        s = 0.0;
        var i = way === 0 ? m : m + 1 | 0;
        $l$loop: while (1 <= i ? i <= (n - 2 | 0) : false) {
          s = hypot_0(l.n11_1[i] - qx, l.p11_1[i] - qz);
          if (s > w)
            break $l$loop;
          if (wound($this, r, i) == null) {
            var e = by * smooth_0(1 - s / w);
            var a = l.n11_1[i] + x * e;
            var b_1 = l.p11_1[i] + z * e;
            var tmp0 = $this.mg_1;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.collections.none' call
              var tmp;
              if (isInterface(tmp0, Collection)) {
                tmp = tmp0.q();
              } else {
                tmp = false;
              }
              if (tmp) {
                tmp$ret$2 = true;
                break $l$block_0;
              }
              var _iterator__ex2g4s = tmp0.f();
              while (_iterator__ex2g4s.g()) {
                var element = _iterator__ex2g4s.h();
                var tmp_0;
                if (element.u13_1 && !(element.n13_1 === $this.bg_1.rj_1[r]) && !(element.n13_1 === $this.bg_1.sj_1[r])) {
                  var tmp_1 = hypot_0(a - element.p13_1, b_1 - element.r13_1);
                  // Inline function 'kotlin.math.min' call
                  var b_2 = hypot_0(l.n11_1[i] - element.p13_1, l.p11_1[i] - element.r13_1);
                  tmp_0 = tmp_1 < Math.min(0.42, b_2);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  tmp$ret$2 = false;
                  break $l$block_0;
                }
              }
              tmp$ret$2 = true;
            }
            if (tmp$ret$2) {
              l.n11_1[i] = a;
              l.p11_1[i] = b_1;
              any = true;
            }
          }
          i = i + (way === 0 ? -1 : 1) | 0;
        }
      }
       while (inductionVariable <= 1);
    if (any) {
      $this.bh_1[r] = true;
      frame($this, r);
    }
    return any;
  }
  function order($this) {
    var m = $this.ih_1.i();
    fill($this.fi_1, -1);
    if ($this.gi_1.length < m) {
      $this.gi_1 = new Int32Array(imul(2, m));
      $this.hi_1 = new Float32Array(imul(2, m));
      $this.ii_1 = new Float32Array(imul(2, m));
      $this.ji_1 = booleanArray(imul(2, m));
    }
    var inductionVariable = 0;
    if (inductionVariable < m)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = $this.ih_1.p(i);
        var e = Companion_instance_24.m1b(c.e1b_1, c.f1b_1);
        var up = c.e1b_1 > c.f1b_1;
        $this.gi_1[i] = $this.fi_1[e];
        $this.fi_1[e] = i;
        $this.ji_1[i] = up;
        $this.hi_1[i] = up ? c.g1b_1 : c.h1b_1;
        $this.ii_1[i] = up ? c.h1b_1 : c.g1b_1;
      }
       while (inductionVariable < m);
  }
  function slacken($this, r) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var a = $this.mg_1.p($this.bg_1.rj_1[r]);
    var b = $this.mg_1.p($this.bg_1.sj_1[r]);
    var way = 0.0;
    var inductionVariable = 1;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        way = way + hypot_0(l.n11_1[i] - l.n11_1[i - 1 | 0], l.p11_1[i] - l.p11_1[i - 1 | 0]);
      }
       while (inductionVariable < n);
    var spare = $this.yh_1[r] - way;
    var i0 = 0;
    var i1 = n - 1 | 0;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!$this.hh_1[r].q()) {
      i1 = 0;
      var from = 0;
      var most = 0.0;
      var inductionVariable_0 = 1;
      if (inductionVariable_0 < n)
        $l$loop: do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (i_0 < (n - 1 | 0) && wound($this, r, i_0) == null)
            continue $l$loop;
          var d = 0.0;
          var inductionVariable_1 = from + 1 | 0;
          if (inductionVariable_1 <= i_0)
            do {
              var q = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              d = d + hypot_0(l.n11_1[q] - l.n11_1[q - 1 | 0], l.p11_1[q] - l.p11_1[q - 1 | 0]);
            }
             while (!(q === i_0));
          if (d > most && (i_0 - from | 0) > 3) {
            most = d;
            i0 = from;
            i1 = i_0;
          }
          from = i_0;
        }
         while (inductionVariable_0 < n);
    }
    if (spare > 0.1 && (i1 - i0 | 0) > 4) {
      var tmp0 = l.n11_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = $this.ci_1;
      var endIndex = tmp0.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, destination, 0, 0, endIndex);
      var tmp0_0 = l.p11_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination_0 = $this.di_1;
      var endIndex_0 = tmp0_0.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = tmp0_0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
      $this.ei_1[i0] = 0.0;
      var inductionVariable_2 = i0 + 1 | 0;
      var last = i1;
      if (inductionVariable_2 <= last)
        do {
          var i_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          $this.ei_1[i_1] = $this.ei_1[i_1 - 1 | 0] + hypot_0($this.ci_1[i_1] - $this.ci_1[i_1 - 1 | 0], $this.di_1[i_1] - $this.di_1[i_1 - 1 | 0]);
        }
         while (!(i_1 === last));
      var still = !a.r1a() && !b.r1a();
      var e = imul(4, r);
      // Inline function 'kotlin.math.min' call
      var b_0 = arch($this, $this.ei_1[i1], spare);
      var high = Math.min(1.15, b_0);
      var moved = hypot_0(a.p13_1 - $this.ai_1[e], a.r13_1 - $this.ai_1[e + 1 | 0]) + hypot_0(b.p13_1 - $this.ai_1[e + 2 | 0], b.r13_1 - $this.ai_1[e + 3 | 0]);
      if (!($this.zh_1[r] >= 0 && (still === $this.bi_1[r] && moved < (still ? 0.01 : 0.35)) && bend($this, r, i0, i1, $this.zh_1[r], high))) {
        var base = 0;
        var inductionVariable_3 = 0;
        var last_0 = $this.lg_1.i() - 1 | 0;
        if (inductionVariable_3 <= last_0)
          do {
            var s = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            if (!(s === r) && $this.lg_1.p(s).s11_1 && !$this.lg_1.p(s).r14())
              base = base + meet($this, r, s) | 0;
          }
           while (inductionVariable_3 <= last_0);
        var was = $this.zh_1[r];
        var cx = $this.ci_1[i1] - $this.ci_1[i0];
        var cz = $this.di_1[i1] - $this.di_1[i0];
        var m = (i0 + i1 | 0) / 2 | 0;
        var now = cx * (l.j11_1[m] - $this.di_1[i0]) - cz * (l.h11_1[m] - $this.ci_1[i0]) > 0.0 ? 1 : 0;
        var best = 9.0;
        $this.zh_1[r] = -1;
        var inductionVariable_4 = 0;
        var last_1 = imul(4, Companion_getInstance_22().c1c_1.length);
        if (inductionVariable_4 < last_1)
          $l$loop_0: do {
            var c = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            var cost = (1 - Companion_getInstance_22().c1c_1[c >> 2]) * 0.8 + (!((c & 1) === now) ? 0.15 : 0.0) + (!((c & 2) === 0) ? 0.12 : 0.0) + (was >= 0 && !(c === was) ? 0.2 : 0.0);
            if (cost >= best || !bend($this, r, i0, i1, c, high))
              continue $l$loop_0;
            $this.bh_1[r] = true;
            frame($this, r);
            var cross = 0;
            var inductionVariable_5 = 0;
            var last_2 = $this.lg_1.i() - 1 | 0;
            if (inductionVariable_5 <= last_2)
              do {
                var s_0 = inductionVariable_5;
                inductionVariable_5 = inductionVariable_5 + 1 | 0;
                if (!(s_0 === r) && $this.lg_1.p(s_0).s11_1 && !$this.lg_1.p(s_0).r14())
                  cross = cross + meet($this, r, s_0) | 0;
              }
               while (inductionVariable_5 <= last_2);
            var tmp_1 = cost;
            // Inline function 'kotlin.math.max' call
            var b_1 = cross - base | 0;
            cost = tmp_1 + Math.max(0, b_1);
            var inductionVariable_6 = 0;
            var last_3 = $this.fg_1;
            if (inductionVariable_6 < last_3)
              do {
                var h = inductionVariable_6;
                inductionVariable_6 = inductionVariable_6 + 1 | 0;
                if ($this.cg_1.eb_1[h] < 0 && $this.cg_1.wk(h)) {
                  var inductionVariable_7 = i0 + 1 | 0;
                  var last_4 = i1;
                  if (inductionVariable_7 < last_4)
                    $l$loop_1: do {
                      var i_2 = inductionVariable_7;
                      inductionVariable_7 = inductionVariable_7 + 1 | 0;
                      var tmp_2;
                      // Inline function 'kotlin.math.abs' call
                      var x = l.n11_1[i_2] - $this.jz(h);
                      if (Math.abs(x) < 0.2) {
                        // Inline function 'kotlin.math.abs' call
                        var x_0 = l.p11_1[i_2] - $this.kz(h);
                        tmp_2 = Math.abs(x_0) < 0.2;
                      } else {
                        tmp_2 = false;
                      }
                      if (tmp_2) {
                        cost = cost + 0.12;
                        break $l$loop_1;
                      }
                    }
                     while (inductionVariable_7 < last_4);
                }
              }
               while (inductionVariable_6 < last_3);
            if (cost < best) {
              best = cost;
              $this.zh_1[r] = c;
            }
          }
           while (inductionVariable_4 < last_1);
        if ($this.zh_1[r] < 0 || !bend($this, r, i0, i1, $this.zh_1[r], high)) {
          var tmp0_1 = $this.ci_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destination_1 = l.n11_1;
          var endIndex_1 = tmp0_1.length;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_3 = tmp0_1;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(tmp_3, destination_1, 0, 0, endIndex_1);
          var tmp0_2 = $this.di_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destination_2 = l.p11_1;
          var endIndex_2 = tmp0_2.length;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_4 = tmp0_2;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(tmp_4, destination_2, 0, 0, endIndex_2);
        }
        $this.ai_1[e] = a.p13_1;
        $this.ai_1[e + 1 | 0] = a.r13_1;
        $this.ai_1[e + 2 | 0] = b.p13_1;
        $this.ai_1[e + 3 | 0] = b.r13_1;
        $this.bi_1[r] = still;
      }
      if ($this.zh_1[r] >= 0) {
        $this.bh_1[r] = true;
      }
      frame($this, r);
    } else {
      $this.zh_1[r] = -1;
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!$this.hh_1[r].q())
      return Unit_instance;
    var d_0 = 0.0;
    var inductionVariable_8 = 1;
    if (inductionVariable_8 < n)
      do {
        var i_3 = inductionVariable_8;
        inductionVariable_8 = inductionVariable_8 + 1 | 0;
        d_0 = d_0 + hypot_0(l.n11_1[i_3] - l.n11_1[i_3 - 1 | 0], l.p11_1[i_3] - l.p11_1[i_3 - 1 | 0]);
      }
       while (inductionVariable_8 < n);
    var tight = smooth_0((-spare - 0.02) / (0.03 * $this.yh_1[r] + 0.16));
    var h0 = a.q13_1 + 0.36 - 0.635;
    var h1 = b.q13_1 + 0.36 - 0.635;
    var s_1 = 0.0;
    var inductionVariable_9 = 0;
    if (inductionVariable_9 < n)
      do {
        var i_4 = inductionVariable_9;
        inductionVariable_9 = inductionVariable_9 + 1 | 0;
        if (i_4 > 0)
          s_1 = s_1 + hypot_0(l.n11_1[i_4] - l.n11_1[i_4 - 1 | 0], l.p11_1[i_4] - l.p11_1[i_4 - 1 | 0]);
        var tmp_5 = s_1;
        // Inline function 'kotlin.math.max' call
        var b_2 = d_0;
        var u = tmp_5 / Math.max(0.01, b_2);
        var tmp0_3 = fall($this, h0, s_1, d_0);
        // Inline function 'kotlin.math.max' call
        var b_3 = fall($this, h1, d_0 - s_1, d_0);
        var tmp$ret$27 = Math.max(tmp0_3, b_3);
        // Inline function 'kotlin.math.max' call
        var b_4 = mix(tmp$ret$27, mix(h0, h1, u), tight);
        var tmp$ret$28 = Math.max(0.0, b_4);
        l.o11_1[i_4] = 0.635 + tmp$ret$28;
      }
       while (inductionVariable_9 < n);
  }
  function fall($this, h, s, all) {
    var tmp0 = 0.4 + 1.25 * h;
    // Inline function 'kotlin.math.max' call
    var b = all * 0.9;
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(0.3, b);
    var w = Math.min(tmp0, b_0);
    var u = 1 - s / w;
    return u <= 0.0 ? 0.0 : h * u * u * (1.5 - 0.5 * u);
  }
  function arch($this, way, spare) {
    // Inline function 'kotlin.math.sqrt' call
    var x = 0.405 * way * spare + 0.25 * spare * spare;
    return Math.sqrt(x);
  }
  function bend($this, r, i0, i1, c, high) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var two = !((c & 2) === 0);
    var d = $this.ei_1[i1];
    var x = $this.ci_1[i1] - $this.ci_1[i0];
    var z = $this.di_1[i1] - $this.di_1[i0];
    // Inline function 'kotlin.math.max' call
    var b = hypot_0(x, z);
    var g = Math.max(0.01, b);
    x = x / g;
    z = z / g;
    var f = high * Companion_getInstance_22().c1c_1[c >> 2] * (two ? 0.5 : 1.0) * ((c & 1) === 1 ? 1.0 : -1.0);
    var soft0 = i0 > 0;
    var soft1 = i1 < (n - 1 | 0);
    var inductionVariable = 0;
    if (inductionVariable < n)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (i <= i0 || i >= i1) {
          l.n11_1[i] = $this.ci_1[i];
          l.p11_1[i] = $this.di_1[i];
          continue $l$loop;
        }
        var u = $this.ei_1[i] / d;
        // Inline function 'kotlin.math.sin' call
        var x_0 = u * 3.141592653589793 * (two ? 2 : 1);
        var w = Math.sin(x_0);
        if (soft0)
          w = w * smooth_0(u * 2.5);
        if (soft1)
          w = w * smooth_0((1 - u) * 2.5);
        l.n11_1[i] = $this.ci_1[i] - z * w * f;
        l.p11_1[i] = $this.di_1[i] + x * w * f;
        var tmp;
        var tmp_0;
        // Inline function 'kotlin.math.abs' call
        var x_1 = l.n11_1[i];
        if (Math.abs(x_1) > $this.gg_1 - 0.3) {
          tmp_0 = true;
        } else {
          tmp_0 = l.p11_1[i] < -0.85;
        }
        if (tmp_0) {
          tmp = true;
        } else {
          tmp = l.p11_1[i] > $this.hg_1 - 0.3;
        }
        if (tmp)
          return false;
      }
       while (inductionVariable < n);
    var _iterator__ex2g4s = $this.mg_1.f();
    $l$loop_0: while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if (!p.u13_1 || p.r1a() || p.n13_1 === $this.bg_1.rj_1[r] || p.n13_1 === $this.bg_1.sj_1[r])
        continue $l$loop_0;
      var was = 9.0;
      var now = 9.0;
      var inside = false;
      var inductionVariable_0 = i0;
      if (inductionVariable_0 < i1)
        do {
          var q = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp0 = was;
          // Inline function 'kotlin.math.min' call
          var b_0 = away($this, p.p13_1, p.r13_1, $this.ci_1[q], $this.di_1[q], $this.ci_1[q + 1 | 0], $this.di_1[q + 1 | 0]);
          was = Math.min(tmp0, b_0);
          var tmp0_0 = now;
          // Inline function 'kotlin.math.min' call
          var b_1 = away($this, p.p13_1, p.r13_1, l.n11_1[q], l.p11_1[q], l.n11_1[q + 1 | 0], l.p11_1[q + 1 | 0]);
          now = Math.min(tmp0_0, b_1);
          if (!($this.di_1[q] > p.r13_1 === $this.di_1[q + 1 | 0] > p.r13_1) && p.p13_1 < $this.ci_1[q] + (p.r13_1 - $this.di_1[q]) / ($this.di_1[q + 1 | 0] - $this.di_1[q]) * ($this.ci_1[q + 1 | 0] - $this.ci_1[q]))
            inside = !inside;
          if (!(l.p11_1[q] > p.r13_1 === l.p11_1[q + 1 | 0] > p.r13_1) && p.p13_1 < l.n11_1[q] + (p.r13_1 - l.p11_1[q]) / (l.p11_1[q + 1 | 0] - l.p11_1[q]) * (l.n11_1[q + 1 | 0] - l.n11_1[q]))
            inside = !inside;
        }
         while (inductionVariable_0 < i1);
      if (inside || (now < 0.42 - 0.01 && now < was - 0.005))
        return false;
    }
    return true;
  }
  function tag($this, r) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var best = tag$room($this, l, r, l.x11_1);
    if (best > 0.7)
      return Unit_instance;
    var inductionVariable = 3;
    var last = n - 3 | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = tag$room($this, l, r, i) - abs_0(i - (n / 2 | 0) | 0) * 0.004;
        if (v > best + 0.05) {
          best = v;
          l.x11_1 = i;
        }
      }
       while (inductionVariable < last);
  }
  function pile($this, one) {
    if (one < 0) {
      $this.ih_1.r3();
    } else {
      var i = $this.ih_1.i();
      $l$loop: while (true) {
        i = i - 1 | 0;
        if (!(i >= 0)) {
          break $l$loop;
        }
        if ($this.ih_1.p(i).e1b_1 === one || $this.ih_1.p(i).f1b_1 === one) {
          $this.ih_1.l2(i);
        }
      }
    }
    if (one >= 0) {
      frame($this, one);
    } else {
      var inductionVariable = 0;
      var last = $this.lg_1.i() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var r = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if ($this.lg_1.p(r).s11_1) {
            frame($this, r);
          }
        }
         while (inductionVariable <= last);
    }
    var inductionVariable_0 = 0;
    var last_0 = $this.lg_1.i() - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var r_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < r_0)
          $l$loop_2: do {
            var s = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (one >= 0 && !(r_0 === one) && !(s === one))
              continue $l$loop_2;
            var p = $this.lg_1.p(r_0);
            var q = $this.lg_1.p(s);
            if (!p.s11_1 || !q.s11_1 || p.r14() || q.r14())
              continue $l$loop_2;
            var m = meet($this, r_0, s);
            if (m === 0)
              continue $l$loop_2;
            var tmp;
            if ($this.pm()) {
              tmp = null;
            } else {
              var tmp0 = $this.hh_1[r_0];
              var tmp$ret$0;
              $l$block: {
                // Inline function 'kotlin.collections.firstOrNull' call
                var _iterator__ex2g4s = tmp0.f();
                while (_iterator__ex2g4s.g()) {
                  var element = _iterator__ex2g4s.h();
                  if (element.n1c_1 === s || element.o1c_1 === s) {
                    tmp$ret$0 = element;
                    break $l$block;
                  }
                }
                tmp$ret$0 = null;
              }
              tmp = tmp$ret$0;
            }
            var j = tmp;
            var d = 0;
            var inductionVariable_2 = 0;
            if (inductionVariable_2 < m)
              do {
                var c = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                if (j == null || !j.h1d(r_0, $this.ch_1[imul(2, c)]) || !j.h1d(s, $this.ch_1[imul(2, c) + 1 | 0]))
                  d = d + $this.dh_1[c] | 0;
              }
               while (inductionVariable_2 < m);
            var l = $this.pm() ? 0 : turns($this, r_0, s);
            var rest = j == null ? l : l > 0 ? l - j.u1c_1 | 0 : l + j.u1c_1 | 0;
            var top = !(rest === 0) && !(d === 0) ? imul(rest, d) > 0 : $this.vg_1[r_0] > $this.vg_1[s];
            var wrong = $this.pm() ? 0 : (rest - (top ? d : -d | 0) | 0) / 2 | 0;
            fill_2($this.eh_1, false, 0, m);
            $l$loop_4: while (!(wrong === 0)) {
              var best = -1;
              var room = -1.0;
              var inductionVariable_3 = 0;
              if (inductionVariable_3 < m)
                $l$loop_3: do {
                  var c_0 = inductionVariable_3;
                  inductionVariable_3 = inductionVariable_3 + 1 | 0;
                  if ($this.eh_1[c_0] || $this.dh_1[c_0] > 0 === top === wrong > 0 || (!(j == null) && j.h1d(r_0, $this.ch_1[imul(2, c_0)]) && j.h1d(s, $this.ch_1[imul(2, c_0) + 1 | 0])))
                    continue $l$loop_3;
                  var v = 99.0;
                  var inductionVariable_4 = 0;
                  if (inductionVariable_4 < m)
                    do {
                      var o = inductionVariable_4;
                      inductionVariable_4 = inductionVariable_4 + 1 | 0;
                      if (!(o === c_0)) {
                        var tmp0_0 = v;
                        // Inline function 'kotlin.math.abs' call
                        var x = $this.ch_1[imul(2, o)] - $this.ch_1[imul(2, c_0)];
                        var tmp0_1 = Math.abs(x);
                        // Inline function 'kotlin.math.abs' call
                        var x_0 = $this.ch_1[imul(2, o) + 1 | 0] - $this.ch_1[imul(2, c_0) + 1 | 0];
                        // Inline function 'kotlin.math.max' call
                        var b = Math.abs(x_0);
                        // Inline function 'kotlin.math.min' call
                        var b_0 = Math.max(tmp0_1, b);
                        v = Math.min(tmp0_0, b_0);
                      }
                    }
                     while (inductionVariable_4 < m);
                  if (v > room) {
                    room = v;
                    best = c_0;
                  }
                }
                 while (inductionVariable_3 < m);
              if (best < 0)
                break $l$loop_4;
              $this.eh_1[best] = true;
              wrong = wrong + (wrong > 0 ? -1 : 1) | 0;
            }
            var inductionVariable_5 = 0;
            if (inductionVariable_5 < m)
              $l$loop_5: do {
                var c_1 = inductionVariable_5;
                inductionVariable_5 = inductionVariable_5 + 1 | 0;
                var at = $this.ch_1[imul(2, c_1)];
                var o2 = $this.ch_1[imul(2, c_1) + 1 | 0];
                if (!(j == null) && j.h1d(r_0, at) && j.h1d(s, o2))
                  continue $l$loop_5;
                $this.ih_1.n(!(top === $this.eh_1[c_1]) ? new Lie(r_0, s, at, o2) : new Lie(s, r_0, o2, at));
              }
               while (inductionVariable_5 < m);
          }
           while (inductionVariable_1 < r_0);
      }
       while (inductionVariable_0 <= last_0);
  }
  function windings($this) {
    var _iterator__ex2g4s = $this.gh_1.f();
    while (_iterator__ex2g4s.g()) {
      var j = _iterator__ex2g4s.h();
      var r = per($this, j.n1c_1);
      var s = per($this, j.o1c_1);
      var inductionVariable = 0;
      var last = j.u1c_1;
      if (inductionVariable < last)
        do {
          var m = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var v = (m + 0.5) / j.u1c_1;
          var a = j.c1d_1[0] + imul(r, j.u1c_1) * v - 0.5;
          var b = j.c1d_1[1] + imul(s, j.u1c_1) * (j.z1c_1 ? 1 - v : v) - 0.5;
          $this.ih_1.n(j.b1d_1 > 0 === ((m % 2 | 0) === 0) ? new Lie(j.n1c_1, j.o1c_1, a, b) : new Lie(j.o1c_1, j.n1c_1, b, a));
        }
         while (inductionVariable < last);
    }
  }
  function spot($this, c, x) {
    var l = $this.lg_1.p(c.e1b_1);
    var i = coerceIn(numberToInt(c.g1b_1), 0, 34);
    return x ? mix(l.n11_1[i], l.n11_1[i + 1 | 0], c.g1b_1 - i) : mix(l.p11_1[i], l.p11_1[i + 1 | 0], c.g1b_1 - i);
  }
  function shove($this, r, at, dx, dz) {
    var l = $this.lg_1.p(r);
    var n = 36;
    var m = coerceIn(numberToInt(at), 0, n - 2 | 0);
    var x = mix(l.n11_1[m], l.n11_1[m + 1 | 0], at - m);
    var z = mix(l.p11_1[m], l.p11_1[m + 1 | 0], at - m);
    var a = m;
    var b = m + 1 | 0;
    while (a > 0 && wound($this, r, a) == null && hypot_0(l.n11_1[a] - x, l.p11_1[a] - z) < 0.95) {
      a = a - 1 | 0;
    }
    while (b < (n - 1 | 0) && wound($this, r, b) == null && hypot_0(l.n11_1[b] - x, l.p11_1[b] - z) < 0.95) {
      b = b + 1 | 0;
    }
    if ((b - a | 0) < 2)
      return false;
    // Inline function 'kotlin.math.min' call
    var b_0 = hypot_0(l.n11_1[a] - x, l.p11_1[a] - z);
    var back = Math.min(0.95, b_0);
    // Inline function 'kotlin.math.min' call
    var b_1 = hypot_0(l.n11_1[b] - x, l.p11_1[b] - z);
    var on2 = Math.min(0.95, b_1);
    var inductionVariable = a;
    var last = b;
    if (inductionVariable <= last)
      $l$loop: do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.vh_1[q] = l.n11_1[q];
        $this.xh_1[q] = l.p11_1[q];
        if (q === a || q === b)
          continue $l$loop;
        var f = hypot_0(l.n11_1[q] - x, l.p11_1[q] - z) / (q <= m ? back : on2);
        if (f < 1.0) {
          var w = (1 - f * f) * (1 - f * f);
          var _array__4zh2yp = l.n11_1;
          var _index_0__fvwizt = q;
          _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] + dx * w;
          var _array__4zh2yp_0 = l.p11_1;
          var _index_0__fvwizt_0 = q;
          _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] + dz * w;
        }
      }
       while (!(q === last));
    var fine = true;
    var _iterator__ex2g4s = $this.mg_1.f();
    $l$loop_1: while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if (!p.u13_1 || p.n13_1 === $this.bg_1.rj_1[r] || p.n13_1 === $this.bg_1.sj_1[r] || hypot_0(p.p13_1 - x, p.r13_1 - z) > 2.0)
        continue $l$loop_1;
      var was = 9.0;
      var now = 9.0;
      var inside = false;
      var inductionVariable_0 = a;
      var last_0 = b;
      if (inductionVariable_0 < last_0)
        do {
          var q_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp0 = was;
          // Inline function 'kotlin.math.min' call
          var b_2 = away($this, p.p13_1, p.r13_1, $this.vh_1[q_0], $this.xh_1[q_0], $this.vh_1[q_0 + 1 | 0], $this.xh_1[q_0 + 1 | 0]);
          was = Math.min(tmp0, b_2);
          var tmp0_0 = now;
          // Inline function 'kotlin.math.min' call
          var b_3 = away($this, p.p13_1, p.r13_1, l.n11_1[q_0], l.p11_1[q_0], l.n11_1[q_0 + 1 | 0], l.p11_1[q_0 + 1 | 0]);
          now = Math.min(tmp0_0, b_3);
          if (!($this.xh_1[q_0] > p.r13_1 === $this.xh_1[q_0 + 1 | 0] > p.r13_1) && p.p13_1 < $this.vh_1[q_0] + (p.r13_1 - $this.xh_1[q_0]) / ($this.xh_1[q_0 + 1 | 0] - $this.xh_1[q_0]) * ($this.vh_1[q_0 + 1 | 0] - $this.vh_1[q_0]))
            inside = !inside;
          if (!(l.p11_1[q_0] > p.r13_1 === l.p11_1[q_0 + 1 | 0] > p.r13_1) && p.p13_1 < l.n11_1[q_0] + (p.r13_1 - l.p11_1[q_0]) / (l.p11_1[q_0 + 1 | 0] - l.p11_1[q_0]) * (l.n11_1[q_0 + 1 | 0] - l.n11_1[q_0]))
            inside = !inside;
        }
         while (inductionVariable_0 < last_0);
      if (inside || (now < 0.42 - 0.01 && now < was - 0.005)) {
        fine = false;
        break $l$loop_1;
      }
    }
    if (!fine) {
      var inductionVariable_1 = a;
      var last_1 = b;
      if (inductionVariable_1 <= last_1)
        do {
          var q_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          l.n11_1[q_1] = $this.vh_1[q_1];
          l.p11_1[q_1] = $this.xh_1[q_1];
        }
         while (!(q_1 === last_1));
    } else {
      $this.bh_1[r] = true;
    }
    return fine;
  }
  function untwine($this, all) {
    var plain = $this.ih_1.i();
    windings($this);
    var moved = -1;
    if ($this.qh_1.length < $this.ih_1.i())
      $this.qh_1 = new Int32Array(imul($this.ih_1.i(), 2));
    fill($this.ph_1, -1);
    var inductionVariable = $this.ih_1.i() - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        $this.qh_1[i] = $this.ph_1[$this.ih_1.p(i).e1b_1];
        $this.ph_1[$this.ih_1.p(i).e1b_1] = i;
      }
       while (0 <= inductionVariable);
    var inductionVariable_0 = 0;
    var last = $this.ih_1.i() - 1 | 0;
    if (inductionVariable_0 <= last)
      $l$loop_8: do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = $this.ih_1.p(i_0);
        var h = $this.ph_1[a.f1b_1];
        $l$loop_7: while (h >= 0) {
          var b = $this.ih_1.p(h);
          h = $this.qh_1[h];
          if (b.f1b_1 === a.e1b_1)
            continue $l$loop_7;
          var n1 = $this.ph_1[b.f1b_1];
          var n2 = all ? $this.ph_1[a.e1b_1] : -1;
          $l$loop_6: while (n1 >= 0 || n2 >= 0) {
            var o;
            if (n2 < 0 || (0 <= n1 ? n1 < n2 : false)) {
              o = n1;
              n1 = $this.qh_1[n1];
            } else {
              o = n2;
              n2 = $this.qh_1[n2];
            }
            var c = $this.ih_1.p(o);
            var ring = c.e1b_1 === b.f1b_1 && c.f1b_1 === a.e1b_1;
            if (!ring && (!all || o >= plain || !(c.e1b_1 === a.e1b_1) || !(c.f1b_1 === b.f1b_1)) || (ring && (a.e1b_1 > a.f1b_1 || a.e1b_1 > b.f1b_1)))
              continue $l$loop_6;
            var ax = spot($this, a, true);
            var az = spot($this, a, false);
            var bx = spot($this, b, true);
            var bz = spot($this, b, false);
            var cx = spot($this, c, true);
            var cz = spot($this, c, false);
            var tmp0 = hypot_0(ax - bx, az - bz);
            var tmp0_0 = hypot_0(bx - cx, bz - cz);
            // Inline function 'kotlin.math.max' call
            var b_0 = hypot_0(cx - ax, cz - az);
            // Inline function 'kotlin.math.max' call
            var b_1 = Math.max(tmp0_0, b_0);
            if (Math.max(tmp0, b_1) > (ring ? 0.42 : 0.42 * 0.8))
              continue $l$loop_6;
            var key = new Long(17, 0);
            var tmp0_1 = multiply(numberToLong(a.e1b_1), new Long(4096, 0));
            // Inline function 'kotlin.Long.plus' call
            var other = imul(a.f1b_1, 64);
            var tmp0_2 = add(tmp0_1, fromInt(other));
            // Inline function 'kotlin.Long.plus' call
            var other_0 = b.f1b_1;
            var tmp = add(tmp0_2, fromInt(other_0));
            var tmp_0 = fromInt(toRawBits(a.g1b_1));
            var tmp_1 = fromInt(toRawBits(b.g1b_1));
            var tmp_2 = fromInt(toRawBits(c.g1b_1));
            var tmp_3 = fromInt(toRawBits(c.h1b_1));
            var tmp0_3 = multiply(numberToLong($this.nh_1[a.e1b_1]), new Long(4096, 0));
            // Inline function 'kotlin.Long.plus' call
            var other_1 = imul($this.nh_1[a.f1b_1], 64);
            var tmp0_4 = add(tmp0_3, fromInt(other_1));
            // Inline function 'kotlin.Long.plus' call
            var other_2 = $this.nh_1[b.f1b_1];
            var tmp$ret$5 = add(tmp0_4, fromInt(other_2));
            // Inline function 'kotlin.longArrayOf' call
            var indexedObject = longArrayOf([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp$ret$5]);
            var inductionVariable_1 = 0;
            var last_0 = indexedObject.length;
            while (inductionVariable_1 < last_0) {
              var v = indexedObject[inductionVariable_1];
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              key = multiply(bitwiseXor(key, v), new Long(2135587861, -1640531527));
              key = bitwiseXor(key, shiftRightUnsigned(key, 32));
            }
            if ($this.oh_1.j1(key))
              continue $l$loop_6;
            var tried = 0;
            $l$loop_5: while (tried < 7 && moved < 0) {
              var best = 0.03;
              var who = -1;
              var turn = 0;
              var at = 0.0;
              var dx = 0.0;
              var dz = 0.0;
              var inductionVariable_2 = 0;
              if (inductionVariable_2 <= 2)
                $l$loop_3: do {
                  var e = inductionVariable_2;
                  inductionVariable_2 = inductionVariable_2 + 1 | 0;
                  if ((tried & 1 << e) === 0) {
                    var r;
                    switch (e) {
                      case 0:
                        r = a.e1b_1;
                        break;
                      case 1:
                        r = b.e1b_1;
                        break;
                      default:
                        r = b.f1b_1;
                        break;
                    }
                    var u;
                    var v_0;
                    var x;
                    var z;
                    var nx;
                    var nz;
                    switch (e) {
                      case 0:
                        u = a.g1b_1;
                        v_0 = ring ? c.h1b_1 : c.g1b_1;
                        x = bx;
                        z = bz;
                        nx = (ax + cx) / 2;
                        nz = (az + cz) / 2;
                        break;
                      case 1:
                        u = b.g1b_1;
                        v_0 = a.h1b_1;
                        x = cx;
                        z = cz;
                        nx = (ax + bx) / 2;
                        nz = (az + bz) / 2;
                        break;
                      default:
                        u = ring ? c.g1b_1 : c.h1b_1;
                        v_0 = b.h1b_1;
                        x = ax;
                        z = az;
                        nx = (bx + cx) / 2;
                        nz = (bz + cz) / 2;
                        break;
                    }
                    var w = (u + v_0) / 2;
                    var m = coerceIn(numberToInt(w), 1, 33);
                    if (!(wound($this, r, m) == null) || !(wound($this, r, m + 1 | 0) == null))
                      continue $l$loop_3;
                    var l = $this.lg_1.p(r);
                    var gx = l.n11_1[m + 1 | 0] - l.n11_1[m];
                    var gz = l.p11_1[m + 1 | 0] - l.p11_1[m];
                    // Inline function 'kotlin.math.max' call
                    var b_2 = hypot_0(gx, gz);
                    var g = Math.max(1.0E-4, b_2);
                    gx = gx / g;
                    gz = gz / g;
                    var off = (nx - x) * -gz + (nz - z) * gx;
                    var side = off >= 0.0 ? 1.0 : -1.0;
                    var ex = -gz * side;
                    var ez = gx * side;
                    var tmp_4 = 0.42 + 0.1;
                    // Inline function 'kotlin.math.abs' call
                    var room = tmp_4 - Math.abs(off);
                    var _iterator__ex2g4s = $this.mg_1.f();
                    $l$loop_4: while (_iterator__ex2g4s.g()) {
                      var p = _iterator__ex2g4s.h();
                      if (!p.u13_1 || p.r1a() || p.n13_1 === $this.bg_1.rj_1[r] || p.n13_1 === $this.bg_1.sj_1[r])
                        continue $l$loop_4;
                      var s = (p.p13_1 - nx) * gx + (p.r13_1 - nz) * gz;
                      var h_0 = (p.p13_1 - nx) * ex + (p.r13_1 - nz) * ez;
                      var f = 1 - s * s / 0.9025;
                      if (h_0 > 0.0 && f > 0.05) {
                        var tmp0_5 = room;
                        // Inline function 'kotlin.math.min' call
                        var b_3 = (h_0 - 0.42) / (f * f);
                        room = Math.min(tmp0_5, b_3);
                      }
                    }
                    var tmp0_6 = room;
                    var tmp0_7 = hypot_0(nx - l.n11_1[0], nz - l.p11_1[0]);
                    // Inline function 'kotlin.math.min' call
                    var b_4 = hypot_0(nx - l.n11_1[35], nz - l.p11_1[35]);
                    // Inline function 'kotlin.math.min' call
                    var b_5 = 0.55 * Math.min(tmp0_7, b_4);
                    room = Math.min(tmp0_6, b_5);
                    var tmp_5 = room;
                    var tmp_6;
                    var tmp_7 = $this.vg_1[r];
                    var tmp0_8 = $this.vg_1[a.e1b_1];
                    var tmp0_9 = $this.vg_1[b.e1b_1];
                    // Inline function 'kotlin.math.max' call
                    var b_6 = $this.vg_1[b.f1b_1];
                    // Inline function 'kotlin.math.max' call
                    var b_7 = Math.max(tmp0_9, b_6);
                    if (tmp_7 >= Math.max(tmp0_8, b_7)) {
                      tmp_6 = 0.08;
                    } else {
                      tmp_6 = 0.0;
                    }
                    var v2 = tmp_5 + tmp_6;
                    if (room > 0.03 && v2 > best) {
                      best = v2;
                      who = r;
                      turn = e;
                      at = w;
                      dx = ex * room;
                      dz = ez * room;
                    }
                  }
                }
                 while (inductionVariable_2 <= 2);
              if (who < 0)
                break $l$loop_5;
              tried = tried | 1 << turn;
              if (shove($this, who, at, dx, dz) || shove($this, who, at, dx * 0.6, dz * 0.6) || shove($this, who, at, dx * 0.3, dz * 0.3))
                moved = who;
            }
            if (moved >= 0)
              break $l$loop_6;
            $this.oh_1.n(key);
          }
          if (moved >= 0)
            break $l$loop_7;
        }
      }
       while (moved < 0 && inductionVariable_0 <= last);
    while ($this.ih_1.i() > plain) {
      $this.ih_1.l2($this.ih_1.i() - 1 | 0);
    }
    return moved;
  }
  function Lie(top, low, at, on) {
    this.e1b_1 = top;
    this.f1b_1 = low;
    this.g1b_1 = at;
    this.h1b_1 = on;
    this.i1b_1 = 1.05;
  }
  function crossed($this, r, s) {
    var a = $this.mg_1.p($this.bg_1.rj_1[r]);
    var b = $this.mg_1.p($this.bg_1.sj_1[r]);
    var c = $this.mg_1.p($this.bg_1.rj_1[s]);
    var d = $this.mg_1.p($this.bg_1.sj_1[s]);
    if (!$this.pm() && $this.cg_1.fb_1[r] && $this.cg_1.fb_1[s] && !carried($this, r) && !carried($this, s))
      return $this.cg_1.i1d(r, s);
    var e = crossed$side(a, b, d);
    return crossed$side(a, b, c) > 0 === e > 0 || crossed$side(c, d, a) > 0 === crossed$side(c, d, b) > 0 ? 0 : e > 0 ? 1 : -1;
  }
  function carried($this, r) {
    return $this.mg_1.p($this.bg_1.rj_1[r]).r1a() || $this.mg_1.p($this.bg_1.sj_1[r]).r1a();
  }
  function turns($this, r, s) {
    if ($this.cg_1.fb_1[r] && $this.cg_1.fb_1[s] && !carried($this, r) && !carried($this, s))
      return $this.cg_1.j1d(r, s);
    var o = crossed($this, r, s);
    var top = $this.vg_1[r] > $this.vg_1[s] ? o : -o | 0;
    if (!$this.cg_1.fb_1[r] || !$this.cg_1.fb_1[s])
      return top;
    var l = $this.cg_1.j1d(r, s);
    var a = carried($this, r);
    var b = carried($this, s);
    if (!a && !b)
      return l;
    if (a && b)
      return ((o - l | 0) % 2 | 0) === 0 ? l : top;
    var g = $this.cg_1.i1d(r, s);
    return a ? (l + o | 0) - g | 0 : (l - o | 0) + g | 0;
  }
  function Joint(r, s, turns) {
    this.n1c_1 = r;
    this.o1c_1 = s;
    this.p1c_1 = turns;
    this.q1c_1 = 0.0;
    this.r1c_1 = 0.0;
    this.s1c_1 = 0.5;
    this.t1c_1 = 0.5;
    this.u1c_1 = 0;
    this.v1c_1 = 1.0;
    this.w1c_1 = 0.0;
    this.x1c_1 = 0.0;
    this.y1c_1 = 0.31725;
    this.z1c_1 = false;
    this.a1d_1 = 1.0;
    this.b1d_1 = 1.0;
    this.c1d_1 = new Float32Array(2);
    this.d1d_1 = new Float32Array(2);
    this.e1d_1 = 0.0;
    this.f1d_1 = 0.0;
    this.g1d_1 = 0.0;
  }
  protoOf(Joint).k1d = function (o) {
    return o === this.n1c_1 ? this.s1c_1 : this.t1c_1;
  };
  protoOf(Joint).l1d = function (o) {
    return o === this.n1c_1 ? this.o1c_1 : this.n1c_1;
  };
  protoOf(Joint).h1d = function (o, at) {
    var e = o === this.n1c_1 ? 0 : 1;
    return at > this.c1d_1[e] && at < this.d1d_1[e];
  };
  protoOf(Joint).m1d = function (o, v) {
    var first = o === this.n1c_1;
    var e = !first && this.z1c_1 ? 1 - v : v;
    var w = e * this.u1c_1 * 3.141592653589793;
    var g = (2 * e - 1) * this.x1c_1;
    var c = first ? 1.0 : -1.0;
    var tmp = this.a1d_1 * c * this.y1c_1;
    // Inline function 'kotlin.math.cos' call
    var l = tmp * Math.cos(w);
    this.e1d_1 = this.q1c_1 + this.v1c_1 * g - this.w1c_1 * l;
    this.g1d_1 = this.r1c_1 + this.w1c_1 * g + this.v1c_1 * l;
    var tmp_0 = this;
    var tmp_1 = 0.635 + 0.15795;
    var tmp_2 = this.b1d_1 * c * 0.15795;
    // Inline function 'kotlin.math.sin' call
    tmp_0.f1d_1 = tmp_1 + tmp_2 * Math.sin(w);
  };
  function Seat(x, z, p, q, odd, cost) {
    this.n1d_1 = x;
    this.o1d_1 = z;
    this.p1d_1 = p;
    this.q1d_1 = q;
    this.r1d_1 = odd;
    this.s1d_1 = cost;
  }
  function Way() {
    this.j1a_1 = new Float32Array(160);
    this.k1a_1 = new Float32Array(160);
    this.l1a_1 = new Float32Array(160);
    this.m1a_1 = new Float32Array(160);
    this.n1a_1 = new Int32Array(160);
    this.o1a_1 = new Float32Array(160);
    this.p1a_1 = new Float32Array(160);
    this.q1a_1 = 0;
  }
  protoOf(Way).t1d = function (i, u, w, what, s) {
    if (this.q1a_1 > 158)
      return Unit_instance;
    var inductionVariable = this.q1a_1;
    var last = i + 1 | 0;
    if (last <= inductionVariable)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        copy(this, j - 1 | 0, j);
      }
       while (!(j === last));
    this.j1a_1[i] = u;
    this.k1a_1[i] = w;
    this.n1a_1[i] = what;
    this.o1a_1[i] = s;
    this.p1a_1[i] = 0.0;
    this.q1a_1 = this.q1a_1 + 1 | 0;
  };
  protoOf(Way).u1d = function (i, u, w, what, s, $super) {
    s = s === VOID ? 0.0 : s;
    var tmp;
    if ($super === VOID) {
      this.t1d(i, u, w, what, s);
      tmp = Unit_instance;
    } else {
      tmp = $super.t1d.call(this, i, u, w, what, s);
    }
    return tmp;
  };
  protoOf(Way).v1d = function (i) {
    var inductionVariable = i;
    var last = this.q1a_1 - 1 | 0;
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        copy(this, j + 1 | 0, j);
      }
       while (inductionVariable < last);
    this.q1a_1 = this.q1a_1 - 1 | 0;
  };
  protoOf(Way).w1d = function (what) {
    var inductionVariable = 0;
    var last = this.q1a_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.n1a_1[i] === what)
          return i;
      }
       while (inductionVariable < last);
    return -1;
  };
  protoOf(Way).x1d = function (ax, az, bx, bz) {
    var tmp0 = ax * bz - az * bx;
    // Inline function 'kotlin.math.atan2' call
    var x = ax * bx + az * bz;
    return Math.atan2(tmp0, x);
  };
  protoOf(Way).y1d = function (i) {
    return this.x1d(this.j1a_1[i] - this.j1a_1[i - 1 | 0], this.k1a_1[i] - this.k1a_1[i - 1 | 0], this.j1a_1[i + 1 | 0] - this.j1a_1[i], this.k1a_1[i + 1 | 0] - this.k1a_1[i]);
  };
  function join($this) {
    var _iterator__ex2g4s = $this.gh_1.f();
    while (_iterator__ex2g4s.g()) {
      var j = _iterator__ex2g4s.h();
      $this.hh_1[j.n1c_1].r3();
      $this.hh_1[j.o1c_1].r3();
    }
    $this.gh_1.r3();
    if ($this.pm())
      return Unit_instance;
    var inductionVariable = 0;
    var last = $this.lg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < r)
          $l$loop_0: do {
            var s = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var p = $this.lg_1.p(r);
            var q = $this.lg_1.p(s);
            if (!p.s11_1 || !q.s11_1 || p.r14() || q.r14() || !$this.cg_1.fb_1[r] || !$this.cg_1.fb_1[s])
              continue $l$loop_0;
            var l = turns($this, r, s);
            if (-1 <= l ? l <= 1 : false) {
              $this.th_1[Companion_instance_24.m1b(r, s)] = null;
              continue $l$loop_0;
            }
            $this.gh_1.n(new Joint(r, s, l));
          }
           while (inductionVariable_0 < r);
      }
       while (inductionVariable <= last);
    if ($this.gh_1.q())
      return Unit_instance;
    $this.sh_1.r3();
    var _iterator__ex2g4s_0 = $this.mg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var p_0 = _iterator__ex2g4s_0.h();
      if (p_0.u13_1 && !p_0.r1a() && $this.cg_1.db_1[p_0.n13_1] >= 0) {
        $this.sh_1.n(p_0);
      }
    }
    var tmp0 = $this.mg_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_1 = tmp0.f();
      while (_iterator__ex2g4s_1.g()) {
        var element = _iterator__ex2g4s_1.h();
        if (element.u13_1 && element.r1a()) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    var calm = tmp$ret$0;
    var _iterator__ex2g4s_2 = $this.gh_1.f();
    while (_iterator__ex2g4s_2.g()) {
      var j_0 = _iterator__ex2g4s_2.h();
      var s_0 = $this.th_1[Companion_instance_24.m1b(j_0.n1c_1, j_0.o1c_1)];
      var odd = !(crossed($this, j_0.n1c_1, j_0.o1c_1) === 0);
      if (!(s_0 == null) && s_0.r1d_1 === odd && !carried($this, j_0.n1c_1) && !carried($this, j_0.o1c_1)) {
        j_0.q1c_1 = s_0.n1d_1;
        j_0.r1c_1 = s_0.o1d_1;
        j_0.s1c_1 = s_0.p1d_1;
        j_0.t1c_1 = s_0.q1d_1;
        clear_0($this, j_0, 0.66);
      } else {
        meeting($this, j_0, odd);
        clear_0($this, j_0);
      }
      $this.hh_1[j_0.n1c_1].n(j_0);
      $this.hh_1[j_0.o1c_1].n(j_0);
    }
    var inductionVariable_1 = 0;
    var last_0 = $this.hh_1.length - 1 | 0;
    if (inductionVariable_1 <= last_0)
      do {
        var r_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!$this.hh_1[r_0].q()) {
          lay($this, r_0);
        }
      }
       while (inductionVariable_1 <= last_0);
    if (calm) {
      // Inline function 'kotlin.repeat' call
      var times = $this.gh_1.i() > 1 ? 2 : 1;
      var inductionVariable_2 = 0;
      if (inductionVariable_2 < times)
        do {
          var index = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var _iterator__ex2g4s_3 = $this.gh_1.f();
          while (_iterator__ex2g4s_3.g()) {
            var j_1 = _iterator__ex2g4s_3.h();
            settle_0($this, j_1);
          }
        }
         while (inductionVariable_2 < times);
    }
    var inductionVariable_3 = 0;
    var last_1 = $this.hh_1.length - 1 | 0;
    if (inductionVariable_3 <= last_1)
      do {
        var r_1 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!$this.hh_1[r_1].q()) {
          lay($this, r_1);
        }
      }
       while (inductionVariable_3 <= last_1);
    var _iterator__ex2g4s_4 = $this.gh_1.f();
    while (_iterator__ex2g4s_4.g()) {
      var j_2 = _iterator__ex2g4s_4.h();
      wind($this, j_2);
    }
    var inductionVariable_4 = 0;
    var last_2 = $this.hh_1.length - 1 | 0;
    if (inductionVariable_4 <= last_2)
      do {
        var r_2 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        $l$loop_2: while (true) {
          var tmp_0;
          if ($this.hh_1[r_2].i() > 0) {
            // Inline function 'kotlin.collections.sumOf' call
            var sum = 0;
            var _iterator__ex2g4s_5 = $this.hh_1[r_2].f();
            while (_iterator__ex2g4s_5.g()) {
              var element_0 = _iterator__ex2g4s_5.h();
              var tmp_1 = sum;
              sum = tmp_1 + imul(2, element_0.u1c_1) | 0;
            }
            tmp_0 = sum > (32 - $this.hh_1[r_2].i() | 0);
          } else {
            tmp_0 = false;
          }
          if (!tmp_0) {
            break $l$loop_2;
          }
          var tmp0_0 = $this.hh_1[r_2];
          var tmp$ret$8;
          $l$block_1: {
            // Inline function 'kotlin.collections.maxBy' call
            var iterator = tmp0_0.f();
            if (!iterator.g())
              throw NoSuchElementException_init_$Create$();
            var maxElem = iterator.h();
            if (!iterator.g()) {
              tmp$ret$8 = maxElem;
              break $l$block_1;
            }
            var maxValue = maxElem.u1c_1;
            do {
              var e = iterator.h();
              var v = e.u1c_1;
              if (compareTo_0(maxValue, v) < 0) {
                maxElem = e;
                maxValue = v;
              }
            }
             while (iterator.g());
            tmp$ret$8 = maxElem;
          }
          var j_3 = tmp$ret$8;
          if (j_3.u1c_1 < 3)
            break $l$loop_2;
          j_3.u1c_1 = j_3.u1c_1 - 2 | 0;
        }
      }
       while (inductionVariable_4 <= last_2);
  }
  function per($this, r) {
    var tmp;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = $this.hh_1[r].f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp_0 = sum;
      sum = tmp_0 + element.u1c_1 | 0;
    }
    var tmp$ret$0 = sum;
    if (imul(4, tmp$ret$0) <= (28 - imul(2, $this.hh_1[r].i()) | 0)) {
      tmp = 4;
    } else {
      tmp = 2;
    }
    return tmp;
  }
  function meeting($this, j, odd) {
    var a = $this.mg_1.p($this.bg_1.rj_1[j.n1c_1]);
    var b = $this.mg_1.p($this.bg_1.sj_1[j.n1c_1]);
    var c = $this.mg_1.p($this.bg_1.rj_1[j.o1c_1]);
    var d = $this.mg_1.p($this.bg_1.sj_1[j.o1c_1]);
    var ux = b.p13_1 - a.p13_1;
    var uz = b.r13_1 - a.r13_1;
    var vx = d.p13_1 - c.p13_1;
    var vz = d.r13_1 - c.r13_1;
    var wx = c.p13_1 - a.p13_1;
    var wz = c.r13_1 - a.r13_1;
    if (odd) {
      var e = ux * vz - uz * vx;
      var tmp;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(e) < 1.0E-5) {
        tmp = 0.5;
      } else {
        tmp = (wx * vz - wz * vx) / e;
      }
      var f = tmp;
      var tmp_0;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(e) < 1.0E-5) {
        tmp_0 = 0.5;
      } else {
        tmp_0 = (wx * uz - wz * ux) / e;
      }
      var g = tmp_0;
      j.s1c_1 = f;
      j.t1c_1 = g;
      j.q1c_1 = a.p13_1 + ux * f;
      j.r1c_1 = a.r13_1 + uz * f;
      return Unit_instance;
    }
    var best = 1.0E9;
    var inductionVariable = 1;
    if (inductionVariable <= 9)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var f_0 = i / 10.0;
        var x = a.p13_1 + ux * f_0;
        var z = a.r13_1 + uz * f_0;
        var tmp_1 = (x - c.p13_1) * vx + (z - c.r13_1) * vz;
        // Inline function 'kotlin.math.max' call
        var b_0 = vx * vx + vz * vz;
        var tmp$ret$2 = Math.max(1.0E-4, b_0);
        var g_0 = coerceIn_0(tmp_1 / tmp$ret$2, 0.1, 0.9);
        var tmp_2 = hypot_0(c.p13_1 + vx * g_0 - x, c.r13_1 + vz * g_0 - z);
        // Inline function 'kotlin.math.abs' call
        var x_0 = f_0 - 0.5;
        var m = tmp_2 + 0.15 * Math.abs(x_0);
        if (m < best) {
          best = m;
          j.s1c_1 = f_0;
          j.t1c_1 = g_0;
          j.q1c_1 = (x + c.p13_1 + vx * g_0) / 2;
          j.r1c_1 = (z + c.r13_1 + vz * g_0) / 2;
        }
      }
       while (inductionVariable <= 9);
  }
  function settle_0($this, j) {
    var i = Companion_instance_24.m1b(j.n1c_1, j.o1c_1);
    var odd = !(crossed($this, j.n1c_1, j.o1c_1) === 0);
    var best = {_v: price($this, j)};
    var old = $this.th_1[i];
    if (best._v < 0.05 + 0.35 * (span($this, j.n1c_1) + span($this, j.o1c_1)) || (!(old == null) && old.r1d_1 === odd && old.n1d_1 === j.q1c_1 && old.o1d_1 === j.r1c_1 && best._v < old.s1d_1 + 0.3)) {
      $this.th_1[i] = new Seat(j.q1c_1, j.r1c_1, j.s1c_1, j.t1c_1, odd, best._v);
      return Unit_instance;
    }
    var x = {_v: j.q1c_1};
    var z = {_v: j.r1c_1};
    var p = {_v: j.s1c_1};
    var q = {_v: j.t1c_1};
    meeting($this, j, odd);
    settle$look($this, j, best, x, z, p, q);
    var p0 = j.s1c_1;
    var q0 = j.t1c_1;
    var x0 = j.q1c_1;
    var z0 = j.r1c_1;
    if (odd) {
      var indexedObject = Companion_getInstance_22().h1c_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var d = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 10)
          do {
            var w = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var e = w * 3.141592653589793 / 5 + d;
            var tmp = j;
            // Inline function 'kotlin.math.cos' call
            tmp.q1c_1 = x0 + d * Math.cos(e);
            var tmp_0 = j;
            // Inline function 'kotlin.math.sin' call
            tmp_0.r1c_1 = z0 + d * Math.sin(e);
            settle$look($this, j, best, x, z, p, q);
          }
           while (inductionVariable_0 < 10);
      }
    } else {
      var a = $this.mg_1.p($this.bg_1.rj_1[j.n1c_1]);
      var b = $this.mg_1.p($this.bg_1.sj_1[j.n1c_1]);
      var c = $this.mg_1.p($this.bg_1.rj_1[j.o1c_1]);
      var d_0 = $this.mg_1.p($this.bg_1.sj_1[j.o1c_1]);
      var inductionVariable_1 = -1;
      var last_0 = Companion_getInstance_22().i1c_1.length;
      if (inductionVariable_1 < last_0)
        do {
          var m = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var inductionVariable_2 = -1;
          var last_1 = Companion_getInstance_22().i1c_1.length;
          if (inductionVariable_2 < last_1)
            do {
              var n = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var indexedObject_0 = Companion_getInstance_22().j1c_1;
              var inductionVariable_3 = 0;
              var last_2 = indexedObject_0.length;
              while (inductionVariable_3 < last_2) {
                var e_0 = indexedObject_0[inductionVariable_3];
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                j.s1c_1 = m < 0 ? p0 : Companion_getInstance_22().i1c_1[m];
                j.t1c_1 = n < 0 ? q0 : Companion_getInstance_22().i1c_1[n];
                j.q1c_1 = mix(mix(a.p13_1, b.p13_1, j.s1c_1), mix(c.p13_1, d_0.p13_1, j.t1c_1), e_0);
                j.r1c_1 = mix(mix(a.r13_1, b.r13_1, j.s1c_1), mix(c.r13_1, d_0.r13_1, j.t1c_1), e_0);
                settle$look($this, j, best, x, z, p, q);
              }
            }
             while (inductionVariable_2 < last_1);
        }
         while (inductionVariable_1 < last_0);
    }
    j.q1c_1 = x._v;
    j.r1c_1 = z._v;
    j.s1c_1 = p._v;
    j.t1c_1 = q._v;
    clear_0($this, j, 0.66);
    lay($this, j.n1c_1);
    lay($this, j.o1c_1);
    wind($this, j);
    $this.th_1[i] = new Seat(j.q1c_1, j.r1c_1, p._v, q._v, odd, best._v);
  }
  function span($this, r) {
    return hypot_0($this.mg_1.p($this.bg_1.rj_1[r]).p13_1 - $this.mg_1.p($this.bg_1.sj_1[r]).p13_1, $this.mg_1.p($this.bg_1.rj_1[r]).r13_1 - $this.mg_1.p($this.bg_1.sj_1[r]).r13_1);
  }
  function price($this, j, enough) {
    enough = enough === VOID ? 1.0E9 : enough;
    var v = 0.0;
    var _iterator__ex2g4s = $this.sh_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      var d = hypot_0(p.p13_1 - j.q1c_1, p.r13_1 - j.r1c_1);
      if (d < 0.8)
        v = v + (2.0 + (0.8 - d) * 8);
    }
    var _iterator__ex2g4s_0 = $this.gh_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var o = _iterator__ex2g4s_0.h();
      if (!(o === j)) {
        var d_0 = hypot_0(o.q1c_1 - j.q1c_1, o.r1c_1 - j.r1c_1);
        if (d_0 < 1.2)
          v = v + (1.2 - d_0) * 5;
      }
    }
    if (v > 6.0)
      return v + 20.0;
    if (v >= enough)
      return v;
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([j.n1c_1, j.o1c_1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      lay($this, r);
      var w = $this.rh_1[r];
      var inductionVariable_0 = 1;
      var last_0 = w.q1a_1;
      if (inductionVariable_0 < last_0)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          v = v + 0.35 * hypot_0(w.l1a_1[i] - w.l1a_1[i - 1 | 0], w.m1a_1[i] - w.m1a_1[i - 1 | 0]);
          if (w.n1a_1[i] >= 0 && !(w.n1a_1[i] === w.n1a_1[i - 1 | 0]))
            v = v + 0.3;
        }
         while (inductionVariable_0 < last_0);
    }
    if (v >= enough)
      return v;
    var inductionVariable_1 = 0;
    var last_1 = $this.lg_1.i() - 1 | 0;
    if (inductionVariable_1 <= last_1)
      $l$loop: do {
        var o_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (o_0 === j.n1c_1 || o_0 === j.o1c_1 || !$this.lg_1.p(o_0).s11_1 || $this.lg_1.p(o_0).r14() || !$this.cg_1.fb_1[o_0])
          continue $l$loop;
        var w_0 = $this.rh_1[o_0];
        var tmp;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!$this.hh_1[o_0].q()) {
          tmp = w_0.q1a_1 > 1;
        } else {
          tmp = false;
        }
        var bent = tmp;
        var a = $this.mg_1.p($this.bg_1.rj_1[o_0]);
        var b = $this.mg_1.p($this.bg_1.sj_1[o_0]);
        var d_1 = 9.0;
        if (bent) {
          var inductionVariable_2 = 1;
          var last_2 = w_0.q1a_1;
          if (inductionVariable_2 < last_2)
            do {
              var i_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var tmp0 = d_1;
              // Inline function 'kotlin.math.min' call
              var b_0 = away($this, j.q1c_1, j.r1c_1, w_0.l1a_1[i_0 - 1 | 0], w_0.m1a_1[i_0 - 1 | 0], w_0.l1a_1[i_0], w_0.m1a_1[i_0]);
              d_1 = Math.min(tmp0, b_0);
            }
             while (inductionVariable_2 < last_2);
        } else
          d_1 = away($this, j.q1c_1, j.r1c_1, a.p13_1, a.r13_1, b.p13_1, b.r13_1);
        if (d_1 < 0.6)
          v = v + (0.6 - d_1) * 9;
      }
       while (inductionVariable_1 <= last_1);
    if (v >= enough)
      return v;
    v = v + wind($this, j) * 1.4;
    var inductionVariable_3 = -1;
    var last_3 = getProgressionLastElement(-1, 1, 2);
    if (inductionVariable_3 <= last_3)
      do {
        var e = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 2 | 0;
        var _iterator__ex2g4s_1 = $this.sh_1.f();
        while (_iterator__ex2g4s_1.g()) {
          var p_0 = _iterator__ex2g4s_1.h();
          if (hypot_0(j.q1c_1 + e * j.v1c_1 * j.x1c_1 - p_0.p13_1, j.r1c_1 + e * j.w1c_1 * j.x1c_1 - p_0.r13_1) < 0.55)
            v = v + 2.0;
        }
      }
       while (!(e === last_3));
    return v;
  }
  function away($this, x, z, ax, az, bx, bz) {
    var dx = bx - ax;
    var dz = bz - az;
    var tmp = (x - ax) * dx + (z - az) * dz;
    // Inline function 'kotlin.math.max' call
    var b = dx * dx + dz * dz;
    var tmp$ret$0 = Math.max(1.0E-6, b);
    var u = coerceIn_0(tmp / tmp$ret$0, 0.0, 1.0);
    return hypot_0(ax + dx * u - x, az + dz * u - z);
  }
  function lay($this, r) {
    var w = $this.rh_1[r];
    var a = $this.mg_1.p($this.bg_1.rj_1[r]);
    var b = $this.mg_1.p($this.bg_1.sj_1[r]);
    var l = $this.hh_1[r];
    var inductionVariable = 1;
    var last = l.i();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var m = i;
        while (m > 0 && l.p(m - 1 | 0).k1d(r) > l.p(m).k1d(r)) {
          var o = l.p(m);
          l.e2(m, l.p(m - 1 | 0));
          l.e2(m - 1 | 0, o);
          m = m - 1 | 0;
        }
      }
       while (inductionVariable < last);
    w.q1a_1 = 0;
    w.u1d(0, a.p13_1, a.r13_1, -1);
    var _iterator__ex2g4s = l.f();
    while (_iterator__ex2g4s.g()) {
      var j = _iterator__ex2g4s.h();
      var u = mix(a.p13_1, b.p13_1, j.k1d(r));
      var v = mix(a.r13_1, b.r13_1, j.k1d(r));
      w.u1d(w.q1a_1, u, v, -2);
      w.u1d(w.q1a_1, j.q1c_1, j.r1c_1, -3 - $this.gh_1.b3(j) | 0);
      w.u1d(w.q1a_1, u, v, -2);
    }
    w.u1d(w.q1a_1, b.p13_1, b.r13_1, -1);
    var i_0 = 1;
    var guard = 0;
    $l$loop_1: while (true) {
      var tmp;
      if (i_0 < (w.q1a_1 - 1 | 0)) {
        var _unary__edvuaz = guard;
        guard = _unary__edvuaz + 1 | 0;
        tmp = _unary__edvuaz < 400;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop_1;
      }
      var what = w.n1a_1[i_0];
      if (what <= -3) {
        i_0 = i_0 + 1 | 0;
        continue $l$loop_1;
      }
      var ax = w.j1a_1[i_0 - 1 | 0];
      var az = w.k1a_1[i_0 - 1 | 0];
      var bx = w.j1a_1[i_0];
      var bz = w.k1a_1[i_0];
      var cx = w.j1a_1[i_0 + 1 | 0];
      var cz = w.k1a_1[i_0 + 1 | 0];
      var turn = (cx - ax) * (bz - az) - (cz - az) * (bx - ax);
      if (what >= 0 && w.p1a_1[i_0] * w.o1a_1[i_0] < 0.0) {
        i_0 = i_0 + 1 | 0;
        continue $l$loop_1;
      }
      var before = w.n1a_1[i_0 - 1 | 0];
      var after = w.n1a_1[i_0 + 1 | 0];
      w.v1d(i_0);
      var s = turn > 0 ? 1.0 : -1.0;
      var at = i_0;
      var ux = ax;
      var uz = az;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(turn) > 1.0E-6)
        $l$loop_5: while ((at - i_0 | 0) < 12) {
          var nx = cx;
          var nz = cz;
          var next = -1;
          var _iterator__ex2g4s_0 = $this.sh_1.f();
          $l$loop_4: while (_iterator__ex2g4s_0.g()) {
            var p = _iterator__ex2g4s_0.h();
            if ($this.bg_1.dk_1[p.n13_1] === r || p.n13_1 === before || p.n13_1 === after || p.n13_1 === what)
              continue $l$loop_4;
            if (((bx - ax) * (p.r13_1 - az) - (bz - az) * (p.p13_1 - ax)) * s >= 0.0 || ((cx - bx) * (p.r13_1 - bz) - (cz - bz) * (p.p13_1 - bx)) * s >= 0.0 || ((cx - ax) * (p.r13_1 - az) - (cz - az) * (p.p13_1 - ax)) * s <= 0.0)
              continue $l$loop_4;
            var used = false;
            var inductionVariable_0 = i_0;
            var last_0 = at;
            if (inductionVariable_0 < last_0)
              do {
                var m_0 = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                if (w.n1a_1[m_0] === p.n13_1)
                  used = true;
              }
               while (inductionVariable_0 < last_0);
            if (used)
              continue $l$loop_4;
            if (((nx - ux) * (p.r13_1 - uz) - (nz - uz) * (p.p13_1 - ux)) * s > 0.0) {
              nx = p.p13_1;
              nz = p.r13_1;
              next = p.n13_1;
            }
          }
          if (next < 0)
            break $l$loop_5;
          var _unary__edvuaz_0 = at;
          at = _unary__edvuaz_0 + 1 | 0;
          w.t1d(_unary__edvuaz_0, nx, nz, next, s);
          ux = nx;
          uz = nz;
        }
      var inductionVariable_1 = i_0;
      var last_1 = at;
      if (inductionVariable_1 < last_1)
        do {
          var m_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          w.p1a_1[m_1] = w.y1d(m_1);
        }
         while (inductionVariable_1 < last_1);
      if (before >= 0) {
        var _array__4zh2yp = w.p1a_1;
        var _index_0__fvwizt = i_0 - 1 | 0;
        _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] + w.x1d(bx - ax, bz - az, w.j1a_1[i_0] - ax, w.k1a_1[i_0] - az);
      }
      if (after >= 0) {
        var _array__4zh2yp_0 = w.p1a_1;
        var _index_0__fvwizt_0 = at;
        _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] - w.x1d(cx - bx, cz - bz, cx - w.j1a_1[at - 1 | 0], cz - w.k1a_1[at - 1 | 0]);
      }
      // Inline function 'kotlin.math.max' call
      var b_0 = i_0 - 1 | 0;
      i_0 = Math.max(1, b_0);
    }
    var m_2 = 0;
    $l$loop_6: while (m_2 < w.q1a_1) {
      w.l1a_1[m_2] = w.j1a_1[m_2];
      w.m1a_1[m_2] = w.k1a_1[m_2];
      if (w.n1a_1[m_2] < 0) {
        m_2 = m_2 + 1 | 0;
        continue $l$loop_6;
      }
      var turn_0 = w.p1a_1[m_2];
      var x = w.j1a_1[m_2];
      var z = w.k1a_1[m_2];
      var what_0 = w.n1a_1[m_2];
      var e = w.o1a_1[m_2];
      var dx = x - w.j1a_1[m_2 - 1 | 0];
      var dz = z - w.k1a_1[m_2 - 1 | 0];
      // Inline function 'kotlin.math.max' call
      var b_1 = hypot_0(dx, dz);
      var d = Math.max(0.001, b_1);
      dx = dx / d;
      dz = dz / d;
      var c = e * (0.42 + 0.03 + (r % 3 | 0) * 0.05);
      var tmp_0;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(turn_0) < 0.7) {
        tmp_0 = 1;
      } else {
        // Inline function 'kotlin.math.abs' call
        var tmp$ret$4 = Math.abs(turn_0);
        tmp_0 = numberToInt(tmp$ret$4 / 0.8) + 2 | 0;
      }
      var steps = tmp_0;
      var inductionVariable_2 = 0;
      if (inductionVariable_2 < steps)
        do {
          var q = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          if (q > 0) {
            w.t1d(m_2, x, z, what_0, e);
          }
          var v_0 = turn_0 * (steps === 1 ? 0.5 : q / (steps - 1.0));
          var tmp_1 = dx;
          // Inline function 'kotlin.math.cos' call
          var tmp_2 = tmp_1 * Math.cos(v_0);
          var tmp_3 = dz;
          // Inline function 'kotlin.math.sin' call
          var ex = tmp_2 - tmp_3 * Math.sin(v_0);
          var tmp_4 = dx;
          // Inline function 'kotlin.math.sin' call
          var tmp_5 = tmp_4 * Math.sin(v_0);
          var tmp_6 = dz;
          // Inline function 'kotlin.math.cos' call
          var ez = tmp_5 + tmp_6 * Math.cos(v_0);
          w.l1a_1[m_2] = x - ez * c;
          w.m1a_1[m_2] = z + ex * c;
          m_2 = m_2 + 1 | 0;
        }
         while (inductionVariable_2 < steps);
    }
  }
  function clear_0($this, j, far) {
    far = far === VOID ? 0.8 : far;
    var _iterator__ex2g4s = $this.sh_1.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      var x = j.q1c_1 - p.p13_1;
      var z = j.r1c_1 - p.r13_1;
      var d = hypot_0(x, z);
      if (d >= far)
        continue $l$loop;
      if (d < 0.02) {
        x = 0.7;
        z = 0.7;
        d = 1.0;
      }
      j.q1c_1 = p.p13_1 + x / d * far;
      j.r1c_1 = p.r13_1 + z / d * far;
    }
  }
  function wind($this, j) {
    var id = -3 - $this.gh_1.b3(j) | 0;
    var a = $this.rh_1[j.n1c_1];
    var b = $this.rh_1[j.o1c_1];
    var i = a.w1d(id);
    var o = b.w1d(id);
    if (i < 1 || o < 1)
      return 9;
    var v = new Float32Array(8);
    var near = {_v: 9.0};
    wind$leg(j, near, v, a, i - 1 | 0, 0);
    wind$leg(j, near, v, a, i + 1 | 0, 2);
    wind$leg(j, near, v, b, o - 1 | 0, 4);
    wind$leg(j, near, v, b, o + 1 | 0, 6);
    var ax = v[2] - v[0];
    var az = v[3] - v[1];
    var bx = v[6] - v[4];
    var bz = v[7] - v[5];
    j.z1c_1 = ax * bx + az * bz < 0;
    var f = j.z1c_1 ? -1.0 : 1.0;
    var x = ax + f * bx;
    var z = az + f * bz;
    var d = hypot_0(x, z);
    if (d < 0.01) {
      x = 1.0;
      z = 0.0;
    } else {
      x = x / d;
      z = z / d;
    }
    j.v1c_1 = x;
    j.w1c_1 = z;
    var l = abs_0(j.p1c_1);
    var best = 99;
    var turns = l;
    var side = 1.0;
    var inductionVariable = l;
    var last = l - 1 | 0;
    if (last <= inductionVariable)
      do {
        var m = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 1)
          do {
            var e = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            j.u1c_1 = m;
            size($this, j, m, near._v);
            j.a1d_1 = e === 0 ? 1.0 : -1.0;
            var c = beside($this, j, a, i, b, o);
            var v2 = (c / 16 | 0) + ((m + abs_0((c % 16 | 0) - 8 | 0) | 0) === l ? 0 : 9) | 0;
            if (v2 < best) {
              best = v2;
              turns = m;
              side = j.a1d_1;
            }
          }
           while (inductionVariable_0 <= 1);
      }
       while (!(m === last));
    j.u1c_1 = turns;
    j.a1d_1 = side;
    size($this, j, turns, near._v);
    j.b1d_1 = (j.p1c_1 > 0 ? 1.0 : -1.0) * f * side;
    return best;
  }
  function size($this, j, turns, near) {
    var tmp0 = turns * 0.29;
    // Inline function 'kotlin.math.min' call
    var b = near * 0.45;
    var h = Math.min(tmp0, b);
    var e = 0.31725;
    var _iterator__ex2g4s = $this.sh_1.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      var x = p.p13_1 - j.q1c_1;
      var z = p.r13_1 - j.r1c_1;
      var tmp;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(x) > 1.7) {
        tmp = true;
      } else {
        // Inline function 'kotlin.math.abs' call
        tmp = Math.abs(z) > 1.7;
      }
      if (tmp)
        continue $l$loop;
      // Inline function 'kotlin.math.abs' call
      var x_0 = x * j.v1c_1 + z * j.w1c_1;
      var a = Math.abs(x_0);
      // Inline function 'kotlin.math.abs' call
      var x_1 = z * j.v1c_1 - x * j.w1c_1;
      var b_0 = Math.abs(x_1);
      var n = 0;
      $l$loop_1: while (true) {
        var _unary__edvuaz = n;
        n = _unary__edvuaz + 1 | 0;
        if (!(_unary__edvuaz < 6)) {
          break $l$loop_1;
        }
        // Inline function 'kotlin.math.max' call
        var b_1 = a - h;
        var u = Math.max(0.0, b_1);
        // Inline function 'kotlin.math.max' call
        var b_2 = b_0 - e;
        var v = Math.max(0.0, b_2);
        if (u * u + v * v >= (0.42 + 0.03) * (0.42 + 0.03))
          break $l$loop_1;
        h = h * 0.8;
        e = e * 0.8;
      }
    }
    j.x1c_1 = h;
    j.y1c_1 = e;
  }
  function beside($this, j, a, i, b, o) {
    var e = 0.5 / imul(per($this, j.n1c_1), j.u1c_1);
    j.m1d(j.n1c_1, e);
    var ax = j.e1d_1;
    var az = j.g1d_1;
    j.m1d(j.n1c_1, 1 - e);
    var bx = j.e1d_1;
    var bz = j.g1d_1;
    e = 0.5 / imul(per($this, j.o1c_1), j.u1c_1);
    j.m1d(j.o1c_1, e);
    var cx = j.e1d_1;
    var cz = j.g1d_1;
    j.m1d(j.o1c_1, 1 - e);
    var dx = j.e1d_1;
    var dz = j.g1d_1;
    var n = 0;
    var sum = 0;
    var inductionVariable = 0;
    var last = a.q1a_1;
    if (inductionVariable < last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x1;
        var z1;
        var x2;
        var z2;
        if (p === i) {
          x1 = ax;
          z1 = az;
          x2 = bx;
          z2 = bz;
        } else if (p < i) {
          x1 = a.l1a_1[p];
          z1 = a.m1a_1[p];
          x2 = (p + 1 | 0) === i ? ax : a.l1a_1[p + 1 | 0];
          z2 = (p + 1 | 0) === i ? az : a.m1a_1[p + 1 | 0];
        } else {
          x1 = (p - 1 | 0) === i ? bx : a.l1a_1[p - 1 | 0];
          z1 = (p - 1 | 0) === i ? bz : a.m1a_1[p - 1 | 0];
          x2 = a.l1a_1[p];
          z2 = a.m1a_1[p];
        }
        var inductionVariable_0 = 0;
        var last_0 = b.q1a_1;
        if (inductionVariable_0 < last_0)
          $l$loop_0: do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (p === i && q === o)
              continue $l$loop_0;
            var x3;
            var z3;
            var x4;
            var z4;
            if (q === o) {
              x3 = cx;
              z3 = cz;
              x4 = dx;
              z4 = dz;
            } else if (q < o) {
              x3 = b.l1a_1[q];
              z3 = b.m1a_1[q];
              x4 = (q + 1 | 0) === o ? cx : b.l1a_1[q + 1 | 0];
              z4 = (q + 1 | 0) === o ? cz : b.m1a_1[q + 1 | 0];
            } else {
              x3 = (q - 1 | 0) === o ? dx : b.l1a_1[q - 1 | 0];
              z3 = (q - 1 | 0) === o ? dz : b.m1a_1[q - 1 | 0];
              x4 = b.l1a_1[q];
              z4 = b.m1a_1[q];
            }
            var s = (x2 - x1) * (z4 - z1) - (z2 - z1) * (x4 - x1);
            if ((x2 - x1) * (z3 - z1) - (z2 - z1) * (x3 - x1) > 0 === s > 0 || (x4 - x3) * (z1 - z3) - (z4 - z3) * (x1 - x3) > 0 === (x4 - x3) * (z2 - z3) - (z4 - z3) * (x2 - x3) > 0)
              continue $l$loop_0;
            n = n + 1 | 0;
            sum = sum + (s > 0 ? 1 : -1) | 0;
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.math.min' call
    var a_0 = n;
    var tmp$ret$0 = Math.min(a_0, 60);
    return (imul(tmp$ret$0, 16) + 8 | 0) + coerceIn(sum, -7, 7) | 0;
  }
  function through($this, r, a, b, ay, by) {
    var n = 36;
    var l = $this.lg_1.p(r);
    var w = $this.rh_1[r];
    var js = $this.hh_1[r];
    var per_0 = per($this, r);
    var legs = js.i() + 1 | 0;
    var first = new Int32Array(legs + 1 | 0);
    var len = new Float32Array(legs);
    var m = 0;
    var i = 0;
    var x = a.p13_1;
    var y = ay;
    var z = a.r13_1;
    var inductionVariable = 0;
    if (inductionVariable < legs)
      do {
        var g = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        first[g] = m;
        $this.vh_1[m] = x;
        $this.wh_1[m] = y;
        $this.xh_1[m] = z;
        m = m + 1 | 0;
        var j = getOrNull_0(js, g);
        var u;
        var v;
        var q;
        if (j == null) {
          u = b.p13_1;
          v = by;
          q = b.r13_1;
        } else {
          j.m1d(r, 0.5 / imul(per_0, j.u1c_1));
          u = j.e1d_1;
          v = j.f1d_1;
          q = j.g1d_1;
        }
        while (i < (w.q1a_1 - 2 | 0) && w.n1a_1[i + 1 | 0] >= 0) {
          m = piece_0($this, m, w, i, w.l1a_1[i + 1 | 0], 0.635, w.m1a_1[i + 1 | 0], r);
          i = i + 1 | 0;
        }
        m = piece_0($this, m, w, i, u, v, q, r);
        i = i + 1 | 0;
        var inductionVariable_0 = first[g] + 1 | 0;
        var last = m;
        if (inductionVariable_0 < last)
          do {
            var e = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            len[g] = len[g] + hypot_0($this.vh_1[e] - $this.vh_1[e - 1 | 0], $this.xh_1[e] - $this.xh_1[e - 1 | 0]);
          }
           while (inductionVariable_0 < last);
        if (!(j == null)) {
          j.m1d(r, 1 - 0.5 / imul(per_0, j.u1c_1));
          x = j.e1d_1;
          y = j.f1d_1;
          z = j.g1d_1;
        }
      }
       while (inductionVariable < legs);
    first[legs] = m;
    // Inline function 'kotlin.collections.sumOf' call
    var sum_1 = 0;
    var _iterator__ex2g4s = js.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp = sum_1;
      sum_1 = tmp + imul(per_0, element.u1c_1) | 0;
    }
    var turns = sum_1;
    // Inline function 'kotlin.math.max' call
    var b_0 = (n - 2 | 0) - turns | 0;
    var free = Math.max(legs, b_0);
    // Inline function 'kotlin.math.max' call
    var b_1 = sum(len);
    var all = Math.max(0.1, b_1);
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(legs);
    while (tmp_0 < legs) {
      var tmp_2 = tmp_0;
      // Inline function 'kotlin.math.max' call
      var b_2 = numberToInt(free * len[tmp_2] / all);
      tmp_1[tmp_2] = Math.max(1, b_2);
      tmp_0 = tmp_0 + 1 | 0;
    }
    var count = tmp_1;
    var left = free - sum_0(count) | 0;
    while (!(left === 0)) {
      var e_0 = 0;
      var inductionVariable_1 = 1;
      if (inductionVariable_1 < legs)
        do {
          var g_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (left > 0 ? len[g_0] / (count[g_0] + 1 | 0) > len[e_0] / (count[e_0] + 1 | 0) : count[g_0] > count[e_0])
            e_0 = g_0;
        }
         while (inductionVariable_1 < legs);
      var _index_0__fvwizt = e_0;
      count[_index_0__fvwizt] = count[_index_0__fvwizt] + (left > 0 ? 1 : -1) | 0;
      left = left + (left > 0 ? -1 : 1) | 0;
    }
    var at = {_v: 0};
    through$bead(at, n, l, a.p13_1, ay, a.r13_1);
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < legs)
      $l$loop_0: do {
        var g_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var e_1 = first[g_1];
        var done = 0.0;
        var inductionVariable_3 = 1;
        var last_0 = count[g_1];
        if (inductionVariable_3 <= last_0)
          do {
            var c = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var goal = len[g_1] * c / (count[g_1] + 1 | 0);
            $l$loop: while (e_1 < (first[g_1 + 1 | 0] - 2 | 0)) {
              var d = hypot_0($this.vh_1[e_1 + 1 | 0] - $this.vh_1[e_1], $this.xh_1[e_1 + 1 | 0] - $this.xh_1[e_1]);
              if (done + d >= goal)
                break $l$loop;
              done = done + d;
              e_1 = e_1 + 1 | 0;
            }
            var tmp_3 = goal - done;
            // Inline function 'kotlin.math.max' call
            var b_3 = hypot_0($this.vh_1[e_1 + 1 | 0] - $this.vh_1[e_1], $this.xh_1[e_1 + 1 | 0] - $this.xh_1[e_1]);
            var tmp$ret$6 = Math.max(1.0E-5, b_3);
            var f = coerceIn_0(tmp_3 / tmp$ret$6, 0.0, 1.0);
            through$bead(at, n, l, mix($this.vh_1[e_1], $this.vh_1[e_1 + 1 | 0], f), mix($this.wh_1[e_1], $this.wh_1[e_1 + 1 | 0], f), mix($this.xh_1[e_1], $this.xh_1[e_1 + 1 | 0], f));
          }
           while (!(c === last_0));
        var tmp0_elvis_lhs = getOrNull_0(js, g_1);
        var tmp_4;
        if (tmp0_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp_4 = tmp0_elvis_lhs;
        }
        var j_0 = tmp_4;
        var s = j_0.n1c_1 === r ? 0 : 1;
        j_0.c1d_1[s] = at._v;
        var inductionVariable_4 = 0;
        var last_1 = imul(per_0, j_0.u1c_1);
        if (inductionVariable_4 < last_1)
          do {
            var c_0 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            j_0.m1d(r, (c_0 + 0.5) / imul(per_0, j_0.u1c_1));
            through$bead(at, n, l, j_0.e1d_1, j_0.f1d_1, j_0.g1d_1);
          }
           while (inductionVariable_4 < last_1);
        j_0.d1d_1[s] = at._v - 1.0;
      }
       while (inductionVariable_2 < legs);
    while (at._v < n)
      through$bead(at, n, l, b.p13_1, by, b.r13_1);
    l.n11_1[n - 1 | 0] = b.p13_1;
    l.o11_1[n - 1 | 0] = by;
    l.p11_1[n - 1 | 0] = b.r13_1;
    var inductionVariable_5 = 0;
    if (inductionVariable_5 < n)
      do {
        var q_0 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        $this.kh_1[q_0] = q_0 === 0 || q_0 === (n - 1 | 0) || !(wound($this, r, q_0) == null);
        $this.jh_1[q_0] = l.o11_1[q_0] > 0.5 + 0.6 || ($this.kh_1[q_0] && (1 <= q_0 ? q_0 <= (n - 2 | 0) : false));
      }
       while (inductionVariable_5 < n);
    var x0 = 1.0E9;
    var x1 = -1.0E9;
    var z0 = 1.0E9;
    var z1 = -1.0E9;
    var inductionVariable_6 = 0;
    if (inductionVariable_6 < n)
      do {
        var q_1 = inductionVariable_6;
        inductionVariable_6 = inductionVariable_6 + 1 | 0;
        var tmp0 = x0;
        // Inline function 'kotlin.math.min' call
        var b_4 = l.n11_1[q_1];
        x0 = Math.min(tmp0, b_4);
        var tmp0_0 = x1;
        // Inline function 'kotlin.math.max' call
        var b_5 = l.n11_1[q_1];
        x1 = Math.max(tmp0_0, b_5);
        var tmp0_1 = z0;
        // Inline function 'kotlin.math.min' call
        var b_6 = l.p11_1[q_1];
        z0 = Math.min(tmp0_1, b_6);
        var tmp0_2 = z1;
        // Inline function 'kotlin.math.max' call
        var b_7 = l.p11_1[q_1];
        z1 = Math.max(tmp0_2, b_7);
      }
       while (inductionVariable_6 < n);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_7 = 0;
    if (inductionVariable_7 < 2)
      do {
        var index = inductionVariable_7;
        inductionVariable_7 = inductionVariable_7 + 1 | 0;
        var _iterator__ex2g4s_0 = $this.sh_1.f();
        $l$loop_1: while (_iterator__ex2g4s_0.g()) {
          var p = _iterator__ex2g4s_0.h();
          if (p === a || p === b || p.p13_1 < x0 - 1.0 || p.p13_1 > x1 + 1.0 || p.r13_1 < z0 - 1.0 || p.r13_1 > z1 + 1.0)
            continue $l$loop_1;
          var inductionVariable_8 = 1;
          var last_2 = n - 1 | 0;
          if (inductionVariable_8 < last_2)
            $l$loop_3: do {
              var q_2 = inductionVariable_8;
              inductionVariable_8 = inductionVariable_8 + 1 | 0;
              if ($this.jh_1[q_2])
                continue $l$loop_3;
              var u_0 = l.n11_1[q_2] - p.p13_1;
              var v_0 = l.p11_1[q_2] - p.r13_1;
              var tmp_5;
              // Inline function 'kotlin.math.abs' call
              if (Math.abs(u_0) >= 0.42) {
                tmp_5 = true;
              } else {
                // Inline function 'kotlin.math.abs' call
                tmp_5 = Math.abs(v_0) >= 0.42;
              }
              if (tmp_5)
                continue $l$loop_3;
              var d_0 = hypot_0(u_0, v_0);
              if (d_0 < 0.42 && d_0 > 0.01) {
                l.n11_1[q_2] = p.p13_1 + u_0 / d_0 * 0.42;
                l.p11_1[q_2] = p.r13_1 + v_0 / d_0 * 0.42;
              }
            }
             while (inductionVariable_8 < last_2);
          var inductionVariable_9 = 0;
          var last_3 = n - 1 | 0;
          if (inductionVariable_9 < last_3)
            $l$loop_4: do {
              var q_3 = inductionVariable_9;
              inductionVariable_9 = inductionVariable_9 + 1 | 0;
              var one = $this.kh_1[q_3];
              var two = $this.kh_1[q_3 + 1 | 0];
              var tmp_6;
              var tmp_7;
              var tmp_8;
              var tmp_9;
              if (one && two || ($this.jh_1[q_3] && !one) || (one && $this.jh_1[q_3 + 1 | 0])) {
                tmp_9 = true;
              } else {
                var tmp0_3 = l.n11_1[q_3];
                // Inline function 'kotlin.math.min' call
                var b_8 = l.n11_1[q_3 + 1 | 0];
                tmp_9 = Math.min(tmp0_3, b_8) - p.p13_1 >= 0.42;
              }
              if (tmp_9) {
                tmp_8 = true;
              } else {
                var tmp_10 = p.p13_1;
                var tmp0_4 = l.n11_1[q_3];
                // Inline function 'kotlin.math.max' call
                var b_9 = l.n11_1[q_3 + 1 | 0];
                tmp_8 = tmp_10 - Math.max(tmp0_4, b_9) >= 0.42;
              }
              if (tmp_8) {
                tmp_7 = true;
              } else {
                var tmp0_5 = l.p11_1[q_3];
                // Inline function 'kotlin.math.min' call
                var b_10 = l.p11_1[q_3 + 1 | 0];
                tmp_7 = Math.min(tmp0_5, b_10) - p.r13_1 >= 0.42;
              }
              if (tmp_7) {
                tmp_6 = true;
              } else {
                var tmp_11 = p.r13_1;
                var tmp0_6 = l.p11_1[q_3];
                // Inline function 'kotlin.math.max' call
                var b_11 = l.p11_1[q_3 + 1 | 0];
                tmp_6 = tmp_11 - Math.max(tmp0_6, b_11) >= 0.42;
              }
              if (tmp_6)
                continue $l$loop_4;
              var gx = l.n11_1[q_3 + 1 | 0] - l.n11_1[q_3];
              var gz = l.p11_1[q_3 + 1 | 0] - l.p11_1[q_3];
              var tmp_12 = (p.p13_1 - l.n11_1[q_3]) * gx + (p.r13_1 - l.p11_1[q_3]) * gz;
              // Inline function 'kotlin.math.max' call
              var b_12 = gx * gx + gz * gz;
              var tmp$ret$19 = Math.max(1.0E-5, b_12);
              var f_0 = coerceIn_0(tmp_12 / tmp$ret$19, 0.0, 1.0);
              var u_1 = l.n11_1[q_3] + gx * f_0 - p.p13_1;
              var v_1 = l.p11_1[q_3] + gz * f_0 - p.r13_1;
              var d_1 = hypot_0(u_1, v_1);
              if (d_1 < 0.42 && d_1 > 0.01) {
                var s_0 = (0.42 - d_1) / d_1;
                if (one) {
                  // Inline function 'kotlin.math.max' call
                  var c_1 = s_0 / Math.max(0.25, f_0);
                  var _array__4zh2yp = l.n11_1;
                  var _index_0__fvwizt_0 = q_3 + 1 | 0;
                  _array__4zh2yp[_index_0__fvwizt_0] = _array__4zh2yp[_index_0__fvwizt_0] + u_1 * c_1;
                  var _array__4zh2yp_0 = l.p11_1;
                  var _index_0__fvwizt_1 = q_3 + 1 | 0;
                  _array__4zh2yp_0[_index_0__fvwizt_1] = _array__4zh2yp_0[_index_0__fvwizt_1] + v_1 * c_1;
                } else if (two) {
                  // Inline function 'kotlin.math.max' call
                  var b_13 = 1 - f_0;
                  var c_2 = s_0 / Math.max(0.25, b_13);
                  var _array__4zh2yp_1 = l.n11_1;
                  _array__4zh2yp_1[q_3] = _array__4zh2yp_1[q_3] + u_1 * c_2;
                  var _array__4zh2yp_2 = l.p11_1;
                  _array__4zh2yp_2[q_3] = _array__4zh2yp_2[q_3] + v_1 * c_2;
                } else {
                  var _array__4zh2yp_3 = l.n11_1;
                  _array__4zh2yp_3[q_3] = _array__4zh2yp_3[q_3] + u_1 * s_0;
                  var _array__4zh2yp_4 = l.p11_1;
                  _array__4zh2yp_4[q_3] = _array__4zh2yp_4[q_3] + v_1 * s_0;
                  var _array__4zh2yp_5 = l.n11_1;
                  var _index_0__fvwizt_2 = q_3 + 1 | 0;
                  _array__4zh2yp_5[_index_0__fvwizt_2] = _array__4zh2yp_5[_index_0__fvwizt_2] + u_1 * s_0;
                  var _array__4zh2yp_6 = l.p11_1;
                  var _index_0__fvwizt_3 = q_3 + 1 | 0;
                  _array__4zh2yp_6[_index_0__fvwizt_3] = _array__4zh2yp_6[_index_0__fvwizt_3] + v_1 * s_0;
                }
              }
            }
             while (inductionVariable_9 < last_3);
        }
      }
       while (inductionVariable_7 < 2);
  }
  function piece_0($this, m, w, i, u, v, q, r) {
    var x = $this.vh_1[m - 1 | 0];
    var y = $this.wh_1[m - 1 | 0];
    var z = $this.xh_1[m - 1 | 0];
    var d = hypot_0(u - x, q - z);
    if (m > 270)
      return m;
    // Inline function 'kotlin.math.min' call
    var b = d * 0.05;
    var sag = Math.min(0.16, b);
    var tmp = u - x;
    // Inline function 'kotlin.math.max' call
    var ex = tmp / Math.max(0.01, d);
    var tmp_0 = q - z;
    // Inline function 'kotlin.math.max' call
    var ez = tmp_0 / Math.max(0.01, d);
    var tmp_1;
    if (d < 0.45) {
      tmp_1 = 1;
    } else if (d < 0.8) {
      tmp_1 = 4;
    } else {
      // Inline function 'kotlin.math.min' call
      var b_0 = numberToInt(d * 4) + 2 | 0;
      tmp_1 = Math.min(16, b_0);
    }
    var steps = tmp_1;
    var inductionVariable = 1;
    if (inductionVariable <= steps)
      do {
        var e = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var f = e / steps;
        $this.vh_1[(m + e | 0) - 1 | 0] = mix(x, u, f);
        var tmp_2 = (m + e | 0) - 1 | 0;
        // Inline function 'kotlin.math.max' call
        var b_1 = mix(y, v, y > v ? 1 - (1 - f) * (1 - f) : f * f) - sag * 4 * f * (1 - f);
        var tmp$ret$4 = Math.max(0.635, b_1);
        $this.wh_1[tmp_2] = tmp$ret$4;
        $this.xh_1[(m + e | 0) - 1 | 0] = mix(z, q, f);
      }
       while (!(e === steps));
    var gx = w.j1a_1[i + 1 | 0] - w.j1a_1[i];
    var gz = w.k1a_1[i + 1 | 0] - w.k1a_1[i];
    var _iterator__ex2g4s = $this.sh_1.f();
    $l$loop_1: while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if ($this.bg_1.dk_1[p.n13_1] === r || p.n13_1 === w.n1a_1[i] || p.n13_1 === w.n1a_1[i + 1 | 0])
        continue $l$loop_1;
      var s = (p.p13_1 - x) * ex + (p.r13_1 - z) * ez;
      if (s < 0.05 || s > d - 0.05)
        continue $l$loop_1;
      var o = (p.p13_1 - x) * ez - (p.r13_1 - z) * ex;
      var own = (p.p13_1 - w.j1a_1[i]) * gz - (p.r13_1 - w.k1a_1[i]) * gx;
      var tmp_3;
      var tmp_4;
      if (own === 0.0) {
        tmp_4 = true;
      } else {
        var tmp_5;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(o) >= 0.5) {
          tmp_5 = o > 0 === own > 0;
        } else {
          tmp_5 = false;
        }
        tmp_4 = tmp_5;
      }
      if (tmp_4) {
        tmp_3 = true;
      } else {
        // Inline function 'kotlin.math.abs' call
        tmp_3 = Math.abs(o) > 1.2;
      }
      if (tmp_3)
        continue $l$loop_1;
      var push = o + (own > 0 ? -0.5 : 0.5);
      // Inline function 'kotlin.math.min' call
      var before = Math.min(1.1, s);
      // Inline function 'kotlin.math.min' call
      var b_2 = d - s;
      var after = Math.min(1.1, b_2);
      var inductionVariable_0 = 0;
      var last = steps - 1 | 0;
      if (inductionVariable_0 < last)
        do {
          var e_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var g = (e_0 + 1.0) / steps * d - s;
          var f_0 = g / (g < 0 ? before : after);
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(f_0) < 1.0) {
            var c = (1 - f_0 * f_0) * (1 - f_0 * f_0) * push;
            var _array__4zh2yp = $this.vh_1;
            var _index_0__fvwizt = m + e_0 | 0;
            _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] + ez * c;
            var _array__4zh2yp_0 = $this.xh_1;
            var _index_0__fvwizt_0 = m + e_0 | 0;
            _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] - ex * c;
          }
        }
         while (inductionVariable_0 < last);
    }
    return m + steps | 0;
  }
  function around($this, r, a, b, len) {
    if (len < 0.4)
      return false;
    var n = 36;
    var l = $this.lg_1.p(r);
    var dx = (b.p13_1 - a.p13_1) / len;
    var dz = (b.r13_1 - a.r13_1) / len;
    var any = false;
    var inductionVariable = 0;
    var last = $this.mg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop_2: do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = $this.mg_1.p(q);
        if (!p.u13_1 || p === a || p === b)
          continue $l$loop_2;
        var s = (p.p13_1 - a.p13_1) * dx + (p.r13_1 - a.r13_1) * dz;
        if (s < 0.12 || s > len - 0.12)
          continue $l$loop_2;
        var e = (p.p13_1 - a.p13_1) * dz - (p.r13_1 - a.r13_1) * dx;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(e) >= 0.5)
          continue $l$loop_2;
        var high = l.o11_1[coerceIn(numberToInt(s / len * (n - 1 | 0)), 1, n - 2 | 0)];
        var w = coerceIn_0(1 - (p.q13_1 - 0.5) / 0.45, 0.0, 1.0) * p.t13_1 * coerceIn_0(1 - (high - 0.5 - 0.5) / 0.4, 0.0, 1.0);
        if (w <= 0.0)
          continue $l$loop_2;
        var own = e > 0 ? -1.0 : 1.0;
        var side = own;
        if (!$this.pm()) {
          var tmp;
          var tmp_0;
          var tmp_1;
          var tmp_2;
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(e) < 0.01) {
            tmp_2 = !carried($this, r);
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp_1 = !p.r1a();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp_0 = $this.cg_1.fb_1[r];
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp = $this.cg_1.db_1[q] >= 0;
          } else {
            tmp = false;
          }
          if (tmp)
            side = $this.cg_1.a1e().b1e($this.cg_1.db_1[$this.bg_1.rj_1[r]], $this.cg_1.db_1[$this.bg_1.sj_1[r]], $this.cg_1.db_1[q]);
        } else {
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(e) < 0.2) {
            var o = $this.mg_1.p($this.bg_1.z1d($this.bg_1.dk_1[q], q));
            side = (o.p13_1 - a.p13_1) * dz - (o.r13_1 - a.r13_1) * dx > e ? 1.0 : -1.0;
            if (crowded($this, r, p, dz * side, -dx * side) && !crowded($this, r, p, -dz * side, dx * side))
              side = -side;
          }
        }
        var round = crowded($this, r, p, dz * side, -dx * side) ? 0.42 : 0.5;
        var push = (e + side * round) * w;
        // Inline function 'kotlin.math.min' call
        var before = Math.min(1.3, s);
        // Inline function 'kotlin.math.min' call
        var b_0 = len - s;
        var after = Math.min(1.3, b_0);
        any = true;
        var inductionVariable_0 = 1;
        var last_0 = n - 1 | 0;
        if (inductionVariable_0 < last_0)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var d = i * len / (n - 1 | 0) - s;
            var u = d / (d < 0 ? before : after);
            // Inline function 'kotlin.math.abs' call
            if (Math.abs(u) < 1.0) {
              var f = (1 - u * u) * (1 - u * u) * push;
              var _array__4zh2yp = l.n11_1;
              _array__4zh2yp[i] = _array__4zh2yp[i] + dz * f;
              var _array__4zh2yp_0 = l.p11_1;
              _array__4zh2yp_0[i] = _array__4zh2yp_0[i] - dx * f;
            }
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable <= last);
    if (any) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < 2)
        do {
          var index = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var inductionVariable_2 = 0;
          var last_1 = $this.mg_1.i() - 1 | 0;
          if (inductionVariable_2 <= last_1)
            $l$loop_3: do {
              var q_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var p_0 = $this.mg_1.p(q_0);
              if (!p_0.u13_1 || p_0 === a || p_0 === b || p_0.q13_1 > 0.5 + 0.1 || p_0.t13_1 < 0.9)
                continue $l$loop_3;
              var inductionVariable_3 = 1;
              var last_2 = n - 1 | 0;
              if (inductionVariable_3 < last_2)
                $l$loop_4: do {
                  var i_0 = inductionVariable_3;
                  inductionVariable_3 = inductionVariable_3 + 1 | 0;
                  if (l.o11_1[i_0] > 0.5 + 0.6)
                    continue $l$loop_4;
                  var x = l.n11_1[i_0] - p_0.p13_1;
                  var z = l.p11_1[i_0] - p_0.r13_1;
                  var d_0 = hypot_0(x, z);
                  if (d_0 < 0.42 && d_0 > 0.01) {
                    l.n11_1[i_0] = p_0.p13_1 + x / d_0 * 0.42;
                    l.p11_1[i_0] = p_0.r13_1 + z / d_0 * 0.42;
                  }
                }
                 while (inductionVariable_3 < last_2);
            }
             while (inductionVariable_2 <= last_1);
        }
         while (inductionVariable_1 < 2);
    }
    return any;
  }
  function crowded($this, r, p, nx, nz) {
    var x = p.p13_1 + nx * (0.5 + 0.05);
    var z = p.r13_1 + nz * (0.5 + 0.05);
    var inductionVariable = 0;
    var last = $this.lg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop_1: do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (s === r || !$this.cg_1.fb_1[s] || !$this.cg_1.fb_1[r] || $this.cg_1.t1a(r, s))
          continue $l$loop_1;
        var c = $this.mg_1.p($this.bg_1.rj_1[s]);
        var d = $this.mg_1.p($this.bg_1.sj_1[s]);
        if (c === p || d === p)
          continue $l$loop_1;
        var s1 = (d.p13_1 - c.p13_1) * (p.r13_1 - c.r13_1) - (d.r13_1 - c.r13_1) * (p.p13_1 - c.p13_1);
        var s2 = (d.p13_1 - c.p13_1) * (z - c.r13_1) - (d.r13_1 - c.r13_1) * (x - c.p13_1);
        if (s1 > 0 === s2 > 0)
          continue $l$loop_1;
        var s3 = (x - p.p13_1) * (c.r13_1 - p.r13_1) - (z - p.r13_1) * (c.p13_1 - p.p13_1);
        var s4 = (x - p.p13_1) * (d.r13_1 - p.r13_1) - (z - p.r13_1) * (d.p13_1 - p.p13_1);
        if (!(s3 > 0 === s4 > 0))
          return true;
      }
       while (inductionVariable <= last);
    return false;
  }
  function frame($this, r) {
    var l = $this.lg_1.p(r);
    var x0 = 1.0E9;
    var x1 = -1.0E9;
    var z0 = 1.0E9;
    var z1 = -1.0E9;
    var inductionVariable = 0;
    if (inductionVariable < 5)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var u0 = 1.0E9;
        var u1 = -1.0E9;
        var v0 = 1.0E9;
        var v1 = -1.0E9;
        var inductionVariable_0 = imul(c, 7);
        var last = imul(c + 1 | 0, 7);
        if (inductionVariable_0 <= last)
          do {
            var o = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = l.n11_1[o];
            var z = l.p11_1[o];
            if (x < u0)
              u0 = x;
            if (x > u1)
              u1 = x;
            if (z < v0)
              v0 = z;
            if (z > v1)
              v1 = z;
          }
           while (!(o === last));
        var e = imul(4, imul(r, 5) + c | 0);
        $this.mh_1[e] = u0;
        $this.mh_1[e + 1 | 0] = u1;
        $this.mh_1[e + 2 | 0] = v0;
        $this.mh_1[e + 3 | 0] = v1;
        if (u0 < x0)
          x0 = u0;
        if (u1 > x1)
          x1 = u1;
        if (v0 < z0)
          z0 = v0;
        if (v1 > z1)
          z1 = v1;
      }
       while (inductionVariable < 5);
    var e_0 = imul(4, r);
    $this.lh_1[e_0] = x0;
    $this.lh_1[e_0 + 1 | 0] = x1;
    $this.lh_1[e_0 + 2 | 0] = z0;
    $this.lh_1[e_0 + 3 | 0] = z1;
  }
  function meet($this, r, s) {
    var p = $this.lg_1.p(r);
    var q = $this.lg_1.p(s);
    var n = 36;
    var m = 0;
    var step = $this.bh_1[r] || $this.bh_1[s] ? 1 : n - 1 | 0;
    var i = 0;
    var e = imul(4, r);
    var x0 = $this.lh_1[imul(4, s)];
    var x1 = $this.lh_1[imul(4, s) + 1 | 0];
    var z0 = $this.lh_1[imul(4, s) + 2 | 0];
    var z1 = $this.lh_1[imul(4, s) + 3 | 0];
    if ($this.lh_1[e + 1 | 0] < x0 || $this.lh_1[e] > x1 || $this.lh_1[e + 3 | 0] < z0 || $this.lh_1[e + 2 | 0] > z1)
      return 0;
    while (i < (n - 1 | 0)) {
      var ax = p.n11_1[i];
      var az = p.p11_1[i];
      var bx = p.n11_1[i + step | 0];
      var bz = p.p11_1[i + step | 0];
      var tmp;
      var tmp_0;
      var tmp_1;
      var tmp_2;
      // Inline function 'kotlin.math.max' call
      if (Math.max(ax, bx) < x0) {
        tmp_2 = true;
      } else {
        // Inline function 'kotlin.math.min' call
        tmp_2 = Math.min(ax, bx) > x1;
      }
      if (tmp_2) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.math.max' call
        tmp_1 = Math.max(az, bz) < z0;
      }
      if (tmp_1) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.math.min' call
        tmp_0 = Math.min(az, bz) > z1;
      }
      if (tmp_0) {
        tmp = n;
      } else {
        tmp = 0;
      }
      var j = tmp;
      $l$loop: while (j < (n - 1 | 0)) {
        if (step === 1 && (j % 7 | 0) === 0) {
          var g = imul(4, imul(s, 5) + (j / 7 | 0) | 0);
          var tmp_3;
          var tmp_4;
          var tmp_5;
          // Inline function 'kotlin.math.max' call
          if (Math.max(ax, bx) < $this.mh_1[g]) {
            tmp_5 = true;
          } else {
            // Inline function 'kotlin.math.min' call
            tmp_5 = Math.min(ax, bx) > $this.mh_1[g + 1 | 0];
          }
          if (tmp_5) {
            tmp_4 = true;
          } else {
            // Inline function 'kotlin.math.max' call
            tmp_4 = Math.max(az, bz) < $this.mh_1[g + 2 | 0];
          }
          if (tmp_4) {
            tmp_3 = true;
          } else {
            // Inline function 'kotlin.math.min' call
            tmp_3 = Math.min(az, bz) > $this.mh_1[g + 3 | 0];
          }
          if (tmp_3) {
            j = j + 7 | 0;
            continue $l$loop;
          }
        }
        var cx = q.n11_1[j];
        var cz = q.p11_1[j];
        var dx = q.n11_1[j + step | 0];
        var dz = q.p11_1[j + step | 0];
        var tmp_6;
        var tmp_7;
        var tmp_8;
        // Inline function 'kotlin.math.max' call
        var tmp_9 = Math.max(ax, bx);
        // Inline function 'kotlin.math.min' call
        if (tmp_9 < Math.min(cx, dx)) {
          tmp_8 = true;
        } else {
          // Inline function 'kotlin.math.max' call
          var tmp_10 = Math.max(cx, dx);
          // Inline function 'kotlin.math.min' call
          tmp_8 = tmp_10 < Math.min(ax, bx);
        }
        if (tmp_8) {
          tmp_7 = true;
        } else {
          // Inline function 'kotlin.math.max' call
          var tmp_11 = Math.max(az, bz);
          // Inline function 'kotlin.math.min' call
          tmp_7 = tmp_11 < Math.min(cz, dz);
        }
        if (tmp_7) {
          tmp_6 = true;
        } else {
          // Inline function 'kotlin.math.max' call
          var tmp_12 = Math.max(cz, dz);
          // Inline function 'kotlin.math.min' call
          tmp_6 = tmp_12 < Math.min(az, bz);
        }
        if (!tmp_6) {
          var d = (bx - ax) * (dz - cz) - (bz - az) * (dx - cx);
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(d) > 1.0E-5) {
            var u = ((cx - ax) * (dz - cz) - (cz - az) * (dx - cx)) / d;
            var v = ((cx - ax) * (bz - az) - (cz - az) * (bx - ax)) / d;
            if (u >= 0.0 && u < 1.0 && v >= 0.0 && v < 1.0) {
              var at = i + u * step;
              var on = j + v * step;
              if ((!$this.pm() || (at > 0.01 * n && at < 0.99 * (n - 1 | 0) && on > 0.01 * n && on < 0.99 * (n - 1 | 0))) && (imul(2, m) + 2 | 0) <= $this.ch_1.length) {
                $this.ch_1[imul(2, m)] = at;
                $this.ch_1[imul(2, m) + 1 | 0] = on;
                $this.dh_1[m] = d > 0.0 ? 1 : -1;
                m = m + 1 | 0;
              }
            }
          }
        }
        j = j + step | 0;
      }
      i = i + step | 0;
    }
    return m;
  }
  function raise($this, c, tight) {
    var top = $this.lg_1.p(c.e1b_1);
    var low = $this.lg_1.p(c.f1b_1);
    var n = 36;
    var j = coerceIn(numberToInt(c.h1b_1), 0, n - 2 | 0);
    var g = c.h1b_1 - j;
    var i0 = coerceIn(numberToInt(c.g1b_1), 0, n - 2 | 0);
    var f0 = c.g1b_1 - i0;
    var up = raise$need(low, j, g, top, i0, f0);
    if (up < 0.02)
      return false;
    if (tight) {
      var a = wound($this, c.f1b_1, j);
      var b = wound($this, c.f1b_1, j + 1 | 0);
      if (!(a == null) && !(b == null)) {
        var tmp0 = up;
        // Inline function 'kotlin.math.min' call
        var b_0 = lowest($this, a) - 0.635;
        var down = Math.min(tmp0, b_0);
        if (down > 0.0) {
          lift_0($this, a, a.n1c_1, -down);
          lift_0($this, a, a.o1c_1, -down);
        }
      } else {
        var inductionVariable = j;
        var last = j + 1 | 0;
        if (inductionVariable <= last)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if ((1 <= i ? i <= (n - 2 | 0) : false) && (i === j ? a : b) == null) {
              var _array__4zh2yp = low.o11_1;
              var _index_0__fvwizt = i;
              var tmp = _array__4zh2yp[_index_0__fvwizt];
              var tmp0_0 = up;
              // Inline function 'kotlin.math.max' call
              var b_1 = low.o11_1[i] - 0.635;
              // Inline function 'kotlin.math.min' call
              var b_2 = Math.max(0.0, b_1);
              _array__4zh2yp[_index_0__fvwizt] = tmp - Math.min(tmp0_0, b_2);
            }
          }
           while (!(i === last));
      }
      up = raise$need(low, j, g, top, i0, f0);
      if (up < 0.02)
        return true;
    }
    if (top.o11_1[i0] > 0.635 + 10 * 0.135 && top.o11_1[i0 + 1 | 0] > 0.635 + 10 * 0.135)
      return false;
    var h0 = wound($this, c.e1b_1, i0);
    var h1 = wound($this, c.e1b_1, i0 + 1 | 0);
    var h = h0 == null ? h1 : h0;
    if (!(h == null) && (!(h.l1d(c.e1b_1) === c.f1b_1) || (!(h0 == null) && !(h1 == null)))) {
      lift_0($this, h, h.n1c_1, up);
      lift_0($this, h, h.o1c_1, up);
      return true;
    }
    if (!(h == null)) {
      var i_0 = !(h0 == null) ? i0 + 1 | 0 : i0;
      var f = !(h0 == null) ? f0 : 1 - f0;
      if (!(1 <= i_0 ? i_0 <= (n - 2 | 0) : false))
        return false;
      var _array__4zh2yp_0 = top.o11_1;
      var tmp_0 = _array__4zh2yp_0[i_0];
      var tmp_1 = up;
      // Inline function 'kotlin.math.max' call
      // Inline function 'kotlin.math.min' call
      var a_0 = tmp_1 / Math.max(0.3, f);
      _array__4zh2yp_0[i_0] = tmp_0 + Math.min(a_0, 0.5);
      return true;
    }
    if (tight) {
      if (i0 < 1) {
        var _array__4zh2yp_1 = top.o11_1;
        var tmp_2 = _array__4zh2yp_1[1];
        var tmp_3 = up;
        // Inline function 'kotlin.math.max' call
        // Inline function 'kotlin.math.min' call
        var a_1 = tmp_3 / Math.max(0.3, f0);
        _array__4zh2yp_1[1] = tmp_2 + Math.min(a_1, 0.5);
      } else if (i0 > (n - 3 | 0)) {
        var _array__4zh2yp_2 = top.o11_1;
        var _index_0__fvwizt_0 = n - 2 | 0;
        var tmp_4 = _array__4zh2yp_2[_index_0__fvwizt_0];
        var tmp_5 = up;
        // Inline function 'kotlin.math.max' call
        var b_3 = 1 - f0;
        // Inline function 'kotlin.math.min' call
        var a_2 = tmp_5 / Math.max(0.3, b_3);
        _array__4zh2yp_2[_index_0__fvwizt_0] = tmp_4 + Math.min(a_2, 0.5);
      } else {
        var _array__4zh2yp_3 = top.o11_1;
        _array__4zh2yp_3[i0] = _array__4zh2yp_3[i0] + up;
        var _array__4zh2yp_4 = top.o11_1;
        var _index_0__fvwizt_1 = i0 + 1 | 0;
        _array__4zh2yp_4[_index_0__fvwizt_1] = _array__4zh2yp_4[_index_0__fvwizt_1] + up;
      }
      return true;
    }
    var x = mix(top.n11_1[i0], top.n11_1[i0 + 1 | 0], f0);
    var z = mix(top.p11_1[i0], top.p11_1[i0 + 1 | 0], f0);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 1)
      do {
        var way = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var i_1 = way === 0 ? i0 : i0 + 1 | 0;
        $l$loop: while ((1 <= i_1 ? i_1 <= (n - 2 | 0) : false) && wound($this, c.e1b_1, i_1) == null) {
          var e = hypot_0(top.n11_1[i_1] - x, top.p11_1[i_1] - z) / c.i1b_1;
          if (e >= 1.0)
            break $l$loop;
          var f_0 = 1 - e * e;
          var _array__4zh2yp_5 = top.o11_1;
          var _index_0__fvwizt_2 = i_1;
          _array__4zh2yp_5[_index_0__fvwizt_2] = _array__4zh2yp_5[_index_0__fvwizt_2] + up * f_0 * f_0;
          i_1 = i_1 + (way === 0 ? -1 : 1) | 0;
        }
      }
       while (inductionVariable_0 <= 1);
    return true;
  }
  function level($this, gap, rounds) {
    var n = 36;
    var inductionVariable = 0;
    var last = $this.lg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = $this.lg_1.p(r).o11_1;
        var inductionVariable_0 = 1;
        var last_0 = n - 1 | 0;
        if (inductionVariable_0 < last_0)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (y[i] > 1.985) {
              y[i] = 1.985;
            }
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable <= last);
    var round = 0;
    $l$loop: while (true) {
      var _unary__edvuaz = round;
      round = _unary__edvuaz + 1 | 0;
      if (!(_unary__edvuaz < rounds)) {
        break $l$loop;
      }
      var fine = true;
      var _iterator__ex2g4s = $this.ih_1.f();
      $l$loop_1: while (_iterator__ex2g4s.g()) {
        var c = _iterator__ex2g4s.h();
        var top = $this.lg_1.p(c.e1b_1).o11_1;
        var low = $this.lg_1.p(c.f1b_1).o11_1;
        var i_0 = coerceIn(numberToInt(c.g1b_1), 0, n - 2 | 0);
        var f = c.g1b_1 - i_0;
        var j = coerceIn(numberToInt(c.h1b_1), 0, n - 2 | 0);
        var g = c.h1b_1 - j;
        var need = gap - mix(top[i_0], top[i_0 + 1 | 0], f) + mix(low[j], low[j + 1 | 0], g);
        if (need < 0.01)
          continue $l$loop_1;
        fine = false;
        var a = i_0 > 0 && top[i_0] < 1.985 ? 1 - f : 0.0;
        var b = i_0 < (n - 2 | 0) && top[i_0 + 1 | 0] < 1.985 ? f : 0.0;
        var d = j > 0 && low[j] > 0.635 ? 1 - g : 0.0;
        var e = j < (n - 2 | 0) && low[j + 1 | 0] > 0.635 ? g : 0.0;
        var all = a * a + b * b + d * d + e * e;
        if (all < 1.0E-4)
          continue $l$loop_1;
        var s = 1.5 * need / all;
        if (a > 0.0) {
          // Inline function 'kotlin.math.min' call
          var b_0 = top[i_0] + a * s;
          top[i_0] = Math.min(1.985, b_0);
        }
        if (b > 0.0) {
          var tmp = i_0 + 1 | 0;
          // Inline function 'kotlin.math.min' call
          var b_1 = top[i_0 + 1 | 0] + b * s;
          top[tmp] = Math.min(1.985, b_1);
        }
        if (d > 0.0) {
          // Inline function 'kotlin.math.max' call
          var b_2 = low[j] - d * s;
          low[j] = Math.max(0.635, b_2);
        }
        if (e > 0.0) {
          var tmp_0 = j + 1 | 0;
          // Inline function 'kotlin.math.max' call
          var b_3 = low[j + 1 | 0] - e * s;
          low[tmp_0] = Math.max(0.635, b_3);
        }
      }
      if (fine)
        return true;
    }
    return false;
  }
  function part_1($this, c, gap) {
    var top = $this.lg_1.p(c.e1b_1);
    var low = $this.lg_1.p(c.f1b_1);
    var n = 36;
    var j = coerceIn(numberToInt(c.h1b_1), 0, n - 2 | 0);
    var g = c.h1b_1 - j;
    var i = coerceIn(numberToInt(c.g1b_1), 0, n - 2 | 0);
    var f = c.g1b_1 - i;
    var up = part$need(low, j, g, gap, top, i, f);
    if (up < 0.01)
      return false;
    var inductionVariable = j;
    var last = j + 1 | 0;
    if (inductionVariable <= last)
      do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (1 <= o ? o <= (n - 2 | 0) : false) {
          // Inline function 'kotlin.math.min' call
          var a = low.o11_1[o];
          var tmp0 = Math.min(a, 0.635);
          // Inline function 'kotlin.math.max' call
          var b = low.o11_1[o] - up;
          var tmp$ret$1 = Math.max(tmp0, b);
          low.o11_1[o] = tmp$ret$1;
        }
      }
       while (!(o === last));
    up = part$need(low, j, g, gap, top, i, f);
    if (up < 0.01)
      return true;
    if (1 <= i ? i <= (n - 3 | 0) : false) {
      var _array__4zh2yp = top.o11_1;
      _array__4zh2yp[i] = _array__4zh2yp[i] + up;
      var _array__4zh2yp_0 = top.o11_1;
      var _index_0__fvwizt = i + 1 | 0;
      _array__4zh2yp_0[_index_0__fvwizt] = _array__4zh2yp_0[_index_0__fvwizt] + up;
    } else if (i < 1) {
      var _array__4zh2yp_1 = top.o11_1;
      var tmp = _array__4zh2yp_1[1];
      var tmp_0 = up;
      // Inline function 'kotlin.math.max' call
      // Inline function 'kotlin.math.min' call
      var b_0 = tmp_0 / Math.max(0.25, f);
      _array__4zh2yp_1[1] = tmp + Math.min(0.4, b_0);
    } else {
      var _array__4zh2yp_2 = top.o11_1;
      var _index_0__fvwizt_0 = n - 2 | 0;
      var tmp_1 = _array__4zh2yp_2[_index_0__fvwizt_0];
      var tmp_2 = up;
      // Inline function 'kotlin.math.max' call
      var b_1 = 1 - f;
      // Inline function 'kotlin.math.min' call
      var b_2 = tmp_2 / Math.max(0.25, b_1);
      _array__4zh2yp_2[_index_0__fvwizt_0] = tmp_1 + Math.min(0.4, b_2);
    }
    return true;
  }
  function lowest($this, h) {
    var y = 9.0;
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var e = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var l = $this.lg_1.p(e === 0 ? h.n1c_1 : h.o1c_1);
        var inductionVariable_0 = numberToInt(h.c1d_1[e]);
        var last = numberToInt(h.d1d_1[e]);
        if (inductionVariable_0 <= last)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (1 <= i ? i <= 34 : false) {
              var tmp0 = y;
              // Inline function 'kotlin.math.min' call
              var b = l.o11_1[i];
              y = Math.min(tmp0, b);
            }
          }
           while (!(i === last));
      }
       while (inductionVariable <= 1);
    return y;
  }
  function wound($this, r, i) {
    var _iterator__ex2g4s = $this.hh_1[r].f();
    while (_iterator__ex2g4s.g()) {
      var h = _iterator__ex2g4s.h();
      var e = h.n1c_1 === r ? 0 : 1;
      if (i >= h.c1d_1[e] && i <= h.d1d_1[e])
        return h;
    }
    return null;
  }
  function lift_0($this, h, r, up) {
    var l = $this.lg_1.p(r);
    var e = h.n1c_1 === r ? 0 : 1;
    var a = numberToInt(h.c1d_1[e]);
    var b = numberToInt(h.d1d_1[e]);
    var inductionVariable = a;
    if (inductionVariable <= b)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (1 <= i ? i <= 34 : false) {
          var _array__4zh2yp = l.o11_1;
          var _index_0__fvwizt = i;
          _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] + up;
        }
      }
       while (!(i === b));
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 1)
      do {
        var way = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var i_0 = way === 0 ? a - 1 | 0 : b + 1 | 0;
        var d = 1;
        while (d < 4 && (1 <= i_0 ? i_0 <= 34 : false) && wound($this, r, i_0) == null) {
          var tmp = i_0;
          var tmp0 = l.o11_1[i_0];
          // Inline function 'kotlin.math.max' call
          var b_0 = mix(l.o11_1[way === 0 ? a : b], l.o11_1[i_0], d / 4.0);
          var tmp$ret$0 = Math.max(tmp0, b_0);
          l.o11_1[tmp] = tmp$ret$0;
          d = d + 1 | 0;
          i_0 = i_0 + (way === 0 ? -1 : 1) | 0;
        }
      }
       while (inductionVariable_0 <= 1);
  }
  function landings($this) {
    var i = 0;
    while (i < $this.vi_1.i()) {
      var a = $this.vi_1.p(i);
      if (a.y1a_1 && !a.w1a_1.y18_1) {
        a.y1a_1 = false;
        $this.mg_1.p(a.x1a_1).d1b(0.0);
      }
      if (!a.z1a_1 && (a.w1a_1.a19_1 > 0.93 || !a.v1a_1.r14())) {
        a.z1a_1 = true;
        $this.tg_1.t19();
        $this.jg_1.n19(Cue_ABOARD_getInstance(), a.u1a_1.x12_1, 1.0, a.u1a_1.z12_1, a.u1a_1.w12_1, $this.ah_1);
      }
      if (!a.v1a_1.r14())
        $this.vi_1.l2(i);
      else {
        i = i + 1 | 0;
      }
    }
  }
  function Companion_22() {
    Companion_instance_22 = this;
    this.n1b_1 = 5;
    this.o1b_1 = 7;
    this.p1b_1 = -2.35;
    this.q1b_1 = 0.5;
    this.r1b_1 = 0.42;
    this.s1b_1 = 0.15795;
    this.t1b_1 = 0.8;
    this.u1b_1 = 0.66;
    this.v1b_1 = 0.31725;
    this.w1b_1 = 0.29;
    this.x1b_1 = 0.35;
    this.y1b_1 = 0.42;
    this.z1b_1 = 0.95;
    this.a1c_1 = 0.31725;
    this.b1c_1 = 1.985;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.c1c_1 = new Float32Array([1.0, 0.7, 0.45, 0.25]);
    this.d1c_1 = 0.66;
    this.e1c_1 = -1;
    this.f1c_1 = -2;
    this.g1c_1 = -3;
    var tmp_0 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_0.h1c_1 = new Float32Array([0.4, 0.8, 1.3, 1.9]);
    var tmp_1 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_1.i1c_1 = new Float32Array([0.5, 0.35, 0.65, 0.2, 0.8]);
    var tmp_2 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_2.j1c_1 = new Float32Array([0.5, 0.3, 0.7]);
    this.k1c_1 = 0.25;
    this.l1c_1 = 5.5;
    this.m1c_1 = 2.08;
  }
  protoOf(Companion_22).c1e = function (ropes) {
    var rows = 1;
    var size = 0.0;
    var inductionVariable = 1;
    if (inductionVariable <= 4)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = 5.5 / (((ropes + q | 0) - 1 | 0) / q | 0);
        // Inline function 'kotlin.math.min' call
        var b = 2.08 / q;
        var s = Math.min(tmp0, b);
        if (s > size + 0.001) {
          size = s;
          rows = q;
        }
      }
       while (inductionVariable <= 4);
    var per = ((ropes + rows | 0) - 1 | 0) / rows | 0;
    var tmp0_0 = size * 1.12;
    // Inline function 'kotlin.math.min' call
    var b_0 = 5.5 / per;
    var step = Math.min(tmp0_0, b_0);
    var tmp0_1 = size * 1.12;
    // Inline function 'kotlin.math.min' call
    var b_1 = 2.08 / rows;
    var across = Math.min(tmp0_1, b_1);
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(ropes);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < ropes)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var c = index / rows | 0;
        var here = c === (per - 1 | 0) ? ropes - imul(c, rows) | 0 : rows;
        var tmp = 0.25 + (c - (per - 1 | 0) / 2.0) * step;
        var tmp_0 = ((index % rows | 0) - (here - 1 | 0) / 2.0) * across;
        // Inline function 'kotlin.math.min' call
        var b_2 = size;
        var tmp$ret$8 = Math.min(1.08, b_2);
        // Inline function 'kotlin.floatArrayOf' call
        var tmp$ret$7 = new Float32Array([tmp, tmp_0, tmp$ret$8]);
        list.n(tmp$ret$7);
      }
       while (inductionVariable_0 < ropes);
    return list;
  };
  var Companion_instance_22;
  function Companion_getInstance_22() {
    if (Companion_instance_22 == null)
      new Companion_22();
    return Companion_instance_22;
  }
  function sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0(function_0) {
    this.d1e_1 = function_0;
  }
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0).k19 = function (r, i, s, j) {
    return this.d1e_1(r, i, s, j);
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0).a2 = function () {
    return this.d1e_1;
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Above) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function KnotPlay$strands$lambda(this$0) {
    return function (r, s) {
      return turns(this$0, r, s);
    };
  }
  function KnotPlay$strands$lambda_0(this$0) {
    return function (r, i, s, j) {
      var c = this$0.fi_1[Companion_instance_24.m1b(r, s)];
      var tmp;
      if (c < 0) {
        tmp = this$0.vg_1[r] > this$0.vg_1[s] ? 1 : -1;
      } else {
        var best = c;
        if (this$0.gi_1[c] >= 0) {
          var m = 1.0E9;
          while (c >= 0) {
            // Inline function 'kotlin.math.abs' call
            var x = this$0.hi_1[c] - i - 0.5;
            var tmp_0 = Math.abs(x);
            // Inline function 'kotlin.math.abs' call
            var x_0 = this$0.ii_1[c] - j - 0.5;
            var d = tmp_0 + Math.abs(x_0);
            if (d < m) {
              m = d;
              best = c;
            }
            c = this$0.gi_1[c];
          }
        }
        tmp = this$0.ji_1[best] ? 1 : -1;
      }
      return tmp;
    };
  }
  function KnotPlay$undo$lambda(this$0) {
    return function (it) {
      return this$0.cg_1.fb_1[numberToInt(it[0])];
    };
  }
  function KnotPlay$undo$lambda_0(this$0) {
    return function (it) {
      return this$0.cg_1.fb_1[it.v1a_1.f11_1];
    };
  }
  function KnotPlay$relief$lambda(this$0, $s) {
    return function (x, z) {
      var tmp;
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(x) < this$0.gg_1) {
        tmp_1 = z > -1.05;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = z < this$0.hg_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 0.635;
      } else {
        var tmp_2;
        var tmp_3;
        if (!this$0.pm()) {
          // Inline function 'kotlin.math.abs' call
          tmp_3 = Math.abs(x) < 4.7 * $s;
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          // Inline function 'kotlin.math.abs' call
          var x_0 = z - -2.35;
          tmp_2 = Math.abs(x_0) < 1.5 * $s;
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          var tmp_4;
          // Inline function 'kotlin.math.abs' call
          var x_1 = z - -2.35;
          if (Math.abs(x_1) > 1.15 * $s) {
            tmp_4 = 1.0;
          } else {
            tmp_4 = 0.78;
          }
          tmp = tmp_4 * $s + 0.135;
        } else {
          tmp = 0.08;
        }
      }
      return tmp;
    };
  }
  function tag$room(this$0, l, $r, i) {
    var d = 1.2;
    var _iterator__ex2g4s = this$0.ih_1.f();
    while (_iterator__ex2g4s.g()) {
      var c = _iterator__ex2g4s.h();
      var tmp0 = d;
      // Inline function 'kotlin.math.min' call
      var b = hypot_0(spot(this$0, c, true) - l.n11_1[i], spot(this$0, c, false) - l.p11_1[i]);
      d = Math.min(tmp0, b);
    }
    var _iterator__ex2g4s_0 = this$0.mg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var p = _iterator__ex2g4s_0.h();
      if (p.u13_1) {
        var tmp0_0 = d;
        // Inline function 'kotlin.math.min' call
        var b_0 = hypot_0(p.p13_1 - l.n11_1[i], p.r13_1 - l.p11_1[i]) - 0.15;
        d = Math.min(tmp0_0, b_0);
      }
    }
    var inductionVariable = 0;
    var last = this$0.fg_1;
    if (inductionVariable < last)
      do {
        var h = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(this$0.bg_1.yj_1[h] === 0) && !this$0.cg_1.wk(h)) {
          var tmp0_1 = d;
          // Inline function 'kotlin.math.min' call
          var b_1 = hypot_0(this$0.jz(h) - l.n11_1[i], this$0.kz(h) - l.p11_1[i]) - 0.1;
          d = Math.min(tmp0_1, b_1);
        }
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = this$0.lg_1.i() - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var o = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (o < $r && this$0.lg_1.p(o).s11_1 && this$0.lg_1.p(o).v11_1 > 0.5) {
          var tmp0_2 = d;
          // Inline function 'kotlin.math.min' call
          var b_2 = hypot_0(this$0.lg_1.p(o).n11_1[this$0.lg_1.p(o).x11_1] - l.n11_1[i], this$0.lg_1.p(o).p11_1[this$0.lg_1.p(o).x11_1] - l.p11_1[i]);
          d = Math.min(tmp0_2, b_2);
        }
      }
       while (inductionVariable_0 <= last_0);
    return d;
  }
  function crossed$side(p, q, o) {
    return (q.p13_1 - p.p13_1) * (o.r13_1 - p.r13_1) - (q.r13_1 - p.r13_1) * (o.p13_1 - p.p13_1);
  }
  function settle$look(this$0, $j, best, x, z, p, q) {
    var v = price(this$0, $j, best._v);
    if (v < best._v - 0.001) {
      best._v = v;
      x._v = $j.q1c_1;
      z._v = $j.r1c_1;
      p._v = $j.s1c_1;
      q._v = $j.t1c_1;
    }
  }
  function wind$leg($j, near, v, w, m, e) {
    var x = w.l1a_1[m] - $j.q1c_1;
    var z = w.m1a_1[m] - $j.r1c_1;
    // Inline function 'kotlin.math.max' call
    var b = hypot_0(x, z);
    var d = Math.max(0.01, b);
    // Inline function 'kotlin.math.min' call
    var a = near._v;
    near._v = Math.min(a, d);
    v[e] = x / d;
    v[e + 1 | 0] = z / d;
  }
  function through$bead(at, n, l, u, v, q) {
    if (at._v < n) {
      l.n11_1[at._v] = u;
      l.o11_1[at._v] = v;
      l.p11_1[at._v] = q;
      at._v = at._v + 1 | 0;
    }
  }
  function raise$need(low, j, g, top, i0, f0) {
    return mix(low.o11_1[j], low.o11_1[j + 1 | 0], g) + 0.31725 - mix(top.o11_1[i0], top.o11_1[i0 + 1 | 0], f0);
  }
  function part$need(low, j, g, $gap, top, i, f) {
    return mix(low.o11_1[j], low.o11_1[j + 1 | 0], g) + $gap - mix(top.o11_1[i], top.o11_1[i + 1 | 0], f);
  }
  function Tap_NO_getInstance_0() {
    static_init_7();
    return Tap_NO_instance_0;
  }
  function Tap_LIFT_getInstance() {
    static_init_7();
    return Tap_LIFT_instance;
  }
  function Tap_PUT_getInstance() {
    static_init_7();
    return Tap_PUT_instance;
  }
  function Tap_BACK_getInstance() {
    static_init_7();
    return Tap_BACK_instance;
  }
  function Tap_FROZEN_getInstance_0() {
    static_init_7();
    return Tap_FROZEN_instance_0;
  }
  function Tap_FIXED_getInstance() {
    static_init_7();
    return Tap_FIXED_instance;
  }
  function Tap_SHORT_getInstance() {
    static_init_7();
    return Tap_SHORT_instance;
  }
  function KnotPlay(k, t) {
    Companion_getInstance_22();
    t = t === VOID ? new Tangle(k) : t;
    this.bg_1 = k;
    this.cg_1 = t;
    this.dg_1 = max_0(this.bg_1.pj_1.ik_1) / 16.0;
    this.eg_1 = max_0(this.bg_1.pj_1.jk_1) / 16.0;
    this.fg_1 = this.bg_1.pj_1.nk();
    var tmp = this;
    // Inline function 'kotlin.math.max' call
    var a = this.dg_1;
    tmp.gg_1 = Math.max(a, 3.4) / 2 * 1.5 + 1.05;
    this.hg_1 = this.eg_1 * 1.5 + 1.05;
    var tmp_0 = this;
    var tmp_1 = -this.gg_1 - 0.25;
    var tmp_2;
    if (this.pm()) {
      tmp_2 = -1.5;
    } else {
      // Inline function 'kotlin.math.min' call
      var b = (2 * this.gg_1 + 0.5) / 9.4;
      tmp_2 = -2.35 - 1.4 * Math.min(1.0, b) + 0.1;
    }
    // Inline function 'kotlin.floatArrayOf' call
    tmp_0.ig_1 = new Float32Array([tmp_1, tmp_2, this.gg_1 + 0.25, this.hg_1 + 0.35]);
    this.jg_1 = new Cues();
    this.kg_1 = ArrayList_init_$Create$();
    var tmp_3 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = this.bg_1.fk();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$7 = new Rope(index, this.bg_1.tj_1[index]);
        list.n(tmp$ret$7);
      }
       while (inductionVariable < size);
    tmp_3.lg_1 = list;
    var tmp_4 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size_0 = this.bg_1.hk();
    var list_0 = ArrayList_init_$Create$_0(size_0);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp$ret$12 = new Peg(index_0, this.bg_1.tj_1[this.bg_1.dk_1[index_0]]);
        list_0.n(tmp$ret$12);
      }
       while (inductionVariable_0 < size_0);
    tmp_4.mg_1 = list_0;
    this.ng_1 = new Float32Array(2);
    this.og_1 = new Float32Array(2);
    this.pg_1 = new Float32Array(2);
    this.qg_1 = new Float32Array(imul(this.bg_1.fk(), 36));
    this.rg_1 = new Float32Array(imul(this.bg_1.fk(), 36));
    this.sg_1 = new Float32Array(imul(this.bg_1.fk(), 36));
    this.tg_1 = new Boat(0, 0, true);
    this.ug_1 = this.pm() ? emptyList() : listOf(this.tg_1);
    var tmp_5 = this;
    var tmp_6 = 0;
    var tmp_7 = this.bg_1.fk();
    var tmp_8 = new Int32Array(tmp_7);
    while (tmp_6 < tmp_7) {
      var tmp_9 = tmp_6;
      tmp_8[tmp_9] = tmp_9;
      tmp_6 = tmp_6 + 1 | 0;
    }
    tmp_5.vg_1 = tmp_8;
    this.wg_1 = this.bg_1.fk();
    this.xg_1 = new Float32Array(this.fg_1);
    this.yg_1 = ArrayList_init_$Create$();
    this.zg_1 = 0.0;
    this.ah_1 = 0;
    this.bh_1 = booleanArray(this.bg_1.fk());
    this.ch_1 = new Float32Array(128);
    this.dh_1 = new Int32Array(64);
    this.eh_1 = booleanArray(64);
    this.fh_1 = -1.0;
    this.gh_1 = ArrayList_init_$Create$();
    var tmp_10 = this;
    var tmp_11 = 0;
    var tmp_12 = this.bg_1.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_13 = Array(tmp_12);
    while (tmp_11 < tmp_12) {
      tmp_13[tmp_11] = ArrayList_init_$Create$();
      tmp_11 = tmp_11 + 1 | 0;
    }
    tmp_10.hh_1 = tmp_13;
    this.ih_1 = ArrayList_init_$Create$();
    this.jh_1 = booleanArray(36);
    this.kh_1 = booleanArray(36);
    this.lh_1 = new Float32Array(imul(4, this.bg_1.fk()));
    this.mh_1 = new Float32Array(imul(20, this.bg_1.fk()));
    this.nh_1 = new Int32Array(this.bg_1.fk());
    this.oh_1 = HashSet_init_$Create$();
    this.ph_1 = new Int32Array(this.bg_1.fk());
    this.qh_1 = new Int32Array(256);
    var tmp_14 = this;
    var tmp_15 = 0;
    var tmp_16 = this.bg_1.fk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_17 = Array(tmp_16);
    while (tmp_15 < tmp_16) {
      tmp_17[tmp_15] = new Way();
      tmp_15 = tmp_15 + 1 | 0;
    }
    tmp_14.rh_1 = tmp_17;
    this.sh_1 = ArrayList_init_$Create$();
    var tmp_18 = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size_1 = imul(this.bg_1.fk(), this.bg_1.fk() + 1 | 0) / 2 | 0;
    tmp_18.th_1 = Array(size_1);
    this.uh_1 = new Long(0, 0);
    this.vh_1 = new Float32Array(300);
    this.wh_1 = new Float32Array(300);
    this.xh_1 = new Float32Array(300);
    var tmp_19 = this;
    var tmp_20 = 0;
    var tmp_21 = this.bg_1.fk();
    var tmp_22 = new Float32Array(tmp_21);
    while (tmp_20 < tmp_21) {
      var tmp_23 = tmp_20;
      tmp_22[tmp_23] = hypot_0(this.jz(this.bg_1.qj_1[this.bg_1.rj_1[tmp_23]]) - this.jz(this.bg_1.qj_1[this.bg_1.sj_1[tmp_23]]), this.kz(this.bg_1.qj_1[this.bg_1.rj_1[tmp_23]]) - this.kz(this.bg_1.qj_1[this.bg_1.sj_1[tmp_23]]));
      tmp_20 = tmp_20 + 1 | 0;
    }
    tmp_19.yh_1 = tmp_22;
    var tmp_24 = this;
    var tmp_25 = 0;
    var tmp_26 = this.bg_1.fk();
    var tmp_27 = new Int32Array(tmp_26);
    while (tmp_25 < tmp_26) {
      tmp_27[tmp_25] = -1;
      tmp_25 = tmp_25 + 1 | 0;
    }
    tmp_24.zh_1 = tmp_27;
    this.ai_1 = new Float32Array(imul(4, this.bg_1.fk()));
    this.bi_1 = booleanArray(this.bg_1.fk());
    this.ci_1 = new Float32Array(36);
    this.di_1 = new Float32Array(36);
    this.ei_1 = new Float32Array(36);
    var tmp_28 = this;
    var tmp_29 = 0;
    var tmp_30 = imul(this.bg_1.fk(), this.bg_1.fk() + 1 | 0) / 2 | 0;
    var tmp_31 = new Int32Array(tmp_30);
    while (tmp_29 < tmp_30) {
      tmp_31[tmp_29] = -1;
      tmp_29 = tmp_29 + 1 | 0;
    }
    tmp_28.fi_1 = tmp_31;
    this.gi_1 = new Int32Array(256);
    this.hi_1 = new Float32Array(256);
    this.ii_1 = new Float32Array(256);
    this.ji_1 = booleanArray(256);
    var tmp_32 = this;
    var tmp_33 = (this.bg_1.oj_1.equals(Rule_NET_getInstance()) ? 0.82 : 1.22) * 0.135;
    var tmp_34;
    if (this.bg_1.oj_1.equals(Rule_NET_getInstance())) {
      tmp_34 = null;
    } else {
      tmp_34 = KnotPlay$strands$lambda(this);
    }
    var tmp_35 = tmp_34;
    var tmp_36 = KnotPlay$strands$lambda_0(this);
    tmp_32.ki_1 = new Strands(this.lg_1, tmp_33, tmp_35, new sam$com_thanhdesign_untieropedock_game_Strands_Above$0_0(tmp_36));
    var inductionVariable_1 = 0;
    var last = this.mg_1.i() - 1 | 0;
    if (inductionVariable_1 <= last)
      do {
        var q = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var p = this.mg_1.p(q);
        p.v13_1 = this.bg_1.wj_1[q];
        if (this.cg_1.db_1[q] >= 0) {
          p.v16(this.jz(this.cg_1.db_1[q]), this.kz(this.cg_1.db_1[q]));
        } else
          p.u13_1 = false;
      }
       while (inductionVariable_1 <= last);
    var inductionVariable_2 = 0;
    var last_0 = this.lg_1.i() - 1 | 0;
    if (inductionVariable_2 <= last_0)
      do {
        var r = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        this.lg_1.p(r).s11_1 = this.cg_1.fb_1[r];
        this.lg_1.p(r).w11_1 = this.bg_1.xj_1[r] - this.cg_1.gb_1 | 0;
        this.lg_1.p(r).v11_1 = this.cg_1.p16(r) ? 0.0 : 1.0;
      }
       while (inductionVariable_2 <= last_0);
    var tmp_37 = this.tg_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = (2 * this.gg_1 + 0.5) / 9.4;
    tmp_37.k10_1 = Math.min(1.0, b_0);
    this.tg_1.v16(0.0, -2.35);
    if (!this.pm()) {
      this.tg_1.a11_1.m(Companion_getInstance_22().c1e(this.bg_1.fk()));
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices_2(this.lg_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var inductionVariable_3 = tmp0.t_1;
      var last_1 = tmp0.u_1;
      if (inductionVariable_3 <= last_1)
        do {
          var element = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          var it = element;
          if (!this.cg_1.fb_1[it]) {
            destination.n(element);
          }
        }
         while (!(element === last_1));
      var gone = destination;
      var _iterator__ex2g4s = gone.f();
      while (_iterator__ex2g4s.g()) {
        var r_0 = _iterator__ex2g4s.h();
        // Inline function 'kotlin.also' call
        aboard(this, r_0).a13_1 = 1.0;
      }
    }
    var inductionVariable_4 = 0;
    var last_2 = this.lg_1.i() - 1 | 0;
    if (inductionVariable_4 <= last_2)
      do {
        var r_1 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        this.lg_1.p(r_1).q11_1 = this.bg_1.rj_1[r_1];
        this.lg_1.p(r_1).r11_1 = this.bg_1.sj_1[r_1];
      }
       while (inductionVariable_4 <= last_2);
    shape(this);
    var _iterator__ex2g4s_0 = this.lg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var r_2 = _iterator__ex2g4s_0.h();
      r_2.u15();
    }
    stand(this);
    this.ki_1.l19();
    this.li_1 = -1;
    this.mi_1 = -1;
    this.ni_1 = booleanArray(this.bg_1.fk());
    this.oi_1 = false;
    this.pi_1 = this.cg_1.qm();
    this.qi_1 = null;
    this.ri_1 = false;
    this.si_1 = ArrayList_init_$Create$();
    this.ti_1 = HashSet_init_$Create$();
    this.ui_1 = ArrayList_init_$Create$();
    this.vi_1 = ArrayList_init_$Create$();
  }
  protoOf(KnotPlay).jz = function (i) {
    return ((this.bg_1.oj_1.equals(Rule_NET_getInstance()) ? this.bg_1.pj_1.ik_1[i] : this.bg_1.pj_1.e1e(i)) / 16.0 - this.dg_1 / 2) * 1.5;
  };
  protoOf(KnotPlay).kz = function (i) {
    return (this.bg_1.oj_1.equals(Rule_NET_getInstance()) ? this.bg_1.pj_1.jk_1[i] : this.bg_1.pj_1.f1e(i)) / 16.0 * 1.5;
  };
  protoOf(KnotPlay).pm = function () {
    return this.bg_1.oj_1.equals(Rule_NET_getInstance());
  };
  protoOf(KnotPlay).qz = function () {
    return this.ig_1;
  };
  protoOf(KnotPlay).pl = function () {
    return this.jg_1;
  };
  protoOf(KnotPlay).v12 = function () {
    return this.kg_1;
  };
  protoOf(KnotPlay).fk = function () {
    return this.lg_1;
  };
  protoOf(KnotPlay).m13 = function () {
    return this.mg_1;
  };
  protoOf(KnotPlay).a10 = function () {
    return this.ug_1;
  };
  protoOf(KnotPlay).tk = function (x, z) {
    var b = -1;
    var m = 0.82;
    var inductionVariable = 0;
    var last = this.mg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.cg_1.db_1[q] < 0)
          continue $l$loop;
        var p = this.mg_1.p(q);
        var d = hypot_0(p.d14_1 - x, p.e14_1 - z) + (this.do(q) ? 0.0 : 0.12);
        if (d < m) {
          m = d;
          b = q;
        }
      }
       while (inductionVariable <= last);
    return b;
  };
  protoOf(KnotPlay).sk = function (x, z) {
    var b = -1;
    var m = 0.95;
    var inductionVariable = 0;
    var last = this.fg_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var d = hypot_0(this.jz(i) - x, this.kz(i) - z);
        if (d < m) {
          m = d;
          b = i;
        }
      }
       while (inductionVariable < last);
    return b;
  };
  protoOf(KnotPlay).yn = function (x, z) {
    var b = -1;
    var m = 0.7;
    var inductionVariable = 0;
    var last = this.lg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!this.cg_1.fb_1[r])
          continue $l$loop;
        var l = this.lg_1.p(r);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 35)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var dx = l.h11_1[i + 1 | 0] - l.h11_1[i];
            var dz = l.j11_1[i + 1 | 0] - l.j11_1[i];
            var u = coerceIn_0(((x - l.h11_1[i]) * dx + (z - l.j11_1[i]) * dz) / (dx * dx + dz * dz + 1.0E-6), 0.0, 1.0);
            var d = hypot_0(l.h11_1[i] + dx * u - x, l.j11_1[i] + dz * u - z);
            if (d < m) {
              m = d;
              b = r;
            }
          }
           while (inductionVariable_0 < 35);
      }
       while (inductionVariable <= last);
    return b;
  };
  protoOf(KnotPlay).do = function (q) {
    return this.cg_1.do(q);
  };
  protoOf(KnotPlay).xk = function (q) {
    if (this.cg_1.db_1[q] < 0)
      return Tap_NO_getInstance_0();
    var p = this.mg_1.p(q);
    if (this.bg_1.wj_1[q]) {
      p.g1e(-3.0);
      nudge(this, q);
      this.jg_1.xl(Cue_NO_getInstance(), p.p13_1, 0.5 + 0.5, p.r13_1);
      return Tap_FIXED_getInstance();
    }
    if (!this.do(q)) {
      p.g1e(-2.0);
      nudge(this, q);
      this.jg_1.n19(Cue_NO_getInstance(), p.p13_1, 0.5 + 0.5, p.r13_1, 0, 1.0);
      return Tap_FROZEN_getInstance_0();
    }
    this.li_1 = q;
    p.h1e();
    this.mi_1 = -1;
    look(this, -1);
    this.jg_1.xl(Cue_LIFT_getInstance(), p.p13_1, 0.5, p.r13_1, p.o13_1);
    return Tap_LIFT_getInstance();
  };
  protoOf(KnotPlay).wn = function (x, z) {
    var q = this.li_1;
    if (q < 0)
      return Unit_instance;
    var near = this.sk(x, z);
    var i = near >= 0 && (near === this.cg_1.db_1[q] || this.cg_1.gk(q, near)) ? near : -1;
    if (i >= 0) {
      this.mg_1.p(q).wn(mix(x, this.jz(i), 0.45), mix(z, this.kz(i), 0.45));
    } else {
      this.mg_1.p(q).wn(x, z);
    }
    if (!(i === this.mi_1)) {
      this.mi_1 = i;
      look(this, i);
      if (i >= 0) {
        this.jg_1.n19(Cue_HOVER_getInstance(), this.jz(i), 0.5, this.kz(i), this.mg_1.p(q).o13_1, this.oi_1 ? 1.0 : 0.0);
      }
    }
  };
  protoOf(KnotPlay).uk = function (i) {
    var q = this.li_1;
    if (q < 0)
      return Tap_NO_getInstance_0();
    if (i === this.cg_1.db_1[q])
      return this.fm();
    if (i < 0)
      return this.fm();
    if (!this.cg_1.gk(q, i)) {
      var s = refused(this, q, i);
      this.fm();
      return s;
    }
    return put_4(this, i);
  };
  protoOf(KnotPlay).ao = function (x, z) {
    if (this.li_1 < 0)
      return Tap_NO_getInstance_0();
    var near = this.sk(x, z);
    var tmp;
    if (this.mi_1 < 0 && near >= 0 && !(near === this.cg_1.db_1[this.li_1])) {
      // Inline function 'kotlin.let' call
      tmp = !(this.bg_1.yj_1[near] === 255) || this.cg_1.wk(near);
    } else {
      tmp = false;
    }
    if (tmp) {
      var s = refused(this, this.li_1, near);
      this.fm();
      return s;
    }
    return this.mi_1 >= 0 && !(this.mi_1 === this.cg_1.db_1[this.li_1]) ? put_4(this, this.mi_1) : this.fm();
  };
  protoOf(KnotPlay).fm = function () {
    var q = this.li_1;
    if (q < 0)
      return Tap_NO_getInstance_0();
    var p = this.mg_1.p(q);
    p.b1b(this.jz(this.cg_1.db_1[q]), this.kz(this.cg_1.db_1[q]));
    this.li_1 = -1;
    this.mi_1 = -1;
    look(this, -1);
    this.jg_1.xl(Cue_BACK_getInstance(), p.p13_1, 0.5, p.r13_1);
    return Tap_BACK_getInstance();
  };
  protoOf(KnotPlay).wi = function (q, i) {
    if (this.li_1 >= 0) {
      this.fm();
    }
    if (!(0 <= q ? q <= (this.mg_1.i() - 1 | 0) : false) || !(0 <= i ? i < this.fg_1 : false) || !this.cg_1.gk(q, i))
      return false;
    this.li_1 = q;
    put_4(this, i);
    return true;
  };
  protoOf(KnotPlay).zn = function (r) {
    if (!this.cg_1.fb_1[r])
      return false;
    if (this.li_1 >= 0) {
      this.fm();
    }
    this.si_1.n(this.cg_1.am());
    var l = this.lg_1.p(r);
    this.jg_1.xl(Cue_CUT_getInstance(), l.h11_1[18], l.i11_1[18], l.j11_1[18], l.g11_1);
    var was = this.cg_1.gb_1;
    this.cg_1.mj(r);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([r, 0.05]);
    this.yg_1.n(tmp$ret$0);
    opened(this, was);
    after(this, 0.3);
    return true;
  };
  protoOf(KnotPlay).lj = function () {
    if (!this.cg_1.lj())
      return false;
    var _iterator__ex2g4s = this.si_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      p.lj();
    }
    var inductionVariable = 0;
    var last = this.fg_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.bg_1.yj_1[i] === 255 && this.cg_1.wk(i) && !this.ti_1.j1(i)) {
          this.ti_1.n(i);
          this.xg_1[i] = 1.0;
          this.jg_1.xl(Cue_UNLOCK_getInstance(), this.jz(i), 0.5, this.kz(i));
        }
      }
       while (inductionVariable < last);
    return true;
  };
  protoOf(KnotPlay).go = function () {
    if (this.li_1 >= 0) {
      this.fm();
    }
    var tmp0_elvis_lhs = removeLastOrNull(this.si_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    this.cg_1.i1e(p);
    removeAll(this.yg_1, KnotPlay$undo$lambda(this));
    removeAll(this.vi_1, KnotPlay$undo$lambda_0(this));
    var inductionVariable = 0;
    var last = this.mg_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var g = this.mg_1.p(q);
        if (this.cg_1.db_1[q] < 0) {
          g.u13_1 = false;
          continue $l$loop;
        }
        if (!g.u13_1 || g.t13_1 < 0.9) {
          g.v16(this.jz(this.cg_1.db_1[q]), this.kz(this.cg_1.db_1[q]));
          g.g1e(-5.0);
        } else if (!(g.d14_1 === this.jz(this.cg_1.db_1[q])) || !(g.e14_1 === this.kz(this.cg_1.db_1[q])) || g.r1a()) {
          g.b1b(this.jz(this.cg_1.db_1[q]), this.kz(this.cg_1.db_1[q]));
        }
      }
       while (inductionVariable <= last);
    $l$loop_0: while (true) {
      var tmp_0;
      if (!this.pm()) {
        var tmp_1 = this.tg_1.z10_1.i();
        // Inline function 'kotlin.collections.count' call
        var count = 0;
        var indexedObject = this.cg_1.fb_1;
        var inductionVariable_0 = 0;
        var last_0 = indexedObject.length;
        while (inductionVariable_0 < last_0) {
          var element = indexedObject[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!element) {
            count = count + 1 | 0;
          }
        }
        tmp_0 = tmp_1 > count;
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop_0;
      }
      var c = this.tg_1.z10_1.l2(this.tg_1.z10_1.i() - 1 | 0);
      this.kg_1.q3(c);
    }
    var inductionVariable_1 = 0;
    var last_1 = this.lg_1.i() - 1 | 0;
    if (inductionVariable_1 <= last_1)
      do {
        var r = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var l = this.lg_1.p(r);
        if (this.cg_1.fb_1[r] && (l.r14() || !l.s11_1)) {
          l.j1e();
          l.b12_1 = 0.0;
          this.ui_1.n(r);
        }
        l.w11_1 = this.bg_1.xj_1[r] - this.cg_1.gb_1 | 0;
      }
       while (inductionVariable_1 <= last_1);
    shape(this);
    var _iterator__ex2g4s = this.ui_1.f();
    while (_iterator__ex2g4s.g()) {
      var r_0 = _iterator__ex2g4s.h();
      this.lg_1.p(r_0).u15();
      this.zh_1[r_0] = -1;
    }
    this.ui_1.r3();
    this.pi_1 = this.cg_1.qm();
    look(this, -1);
    this.jg_1.xl(Cue_UNDO_getInstance());
    this.fh_1 = -1.0;
    return true;
  };
  protoOf(KnotPlay).c16 = function (dt) {
    this.zg_1 = this.zg_1 + dt;
    var inductionVariable = 0;
    var last = this.xg_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.xg_1[i] > 0.0) {
          // Inline function 'kotlin.math.max' call
          var b = this.xg_1[i] - dt * 0.9;
          var tmp$ret$0 = Math.max(0.0, b);
          this.xg_1[i] = tmp$ret$0;
        }
      }
       while (inductionVariable <= last);
    var _iterator__ex2g4s = this.mg_1.f();
    while (_iterator__ex2g4s.g()) {
      var p = _iterator__ex2g4s.h();
      if (p.u13_1 && p.r19(dt)) {
        this.jg_1.n19(Cue_PUT_getInstance(), p.p13_1, 0.5, p.r13_1, p.o13_1, this.pi_1 === 0 ? 1.0 : 0.0);
        nudge(this, p.n13_1);
      }
    }
    var i_0 = 0;
    while (i_0 < this.yg_1.i()) {
      var a = this.yg_1.p(i_0);
      a[1] = a[1] - dt;
      if (a[1] <= 0.0) {
        this.yg_1.l2(i_0);
        free(this, numberToInt(a[0]));
      } else {
        i_0 = i_0 + 1 | 0;
      }
    }
    var tmp;
    if (this.yg_1.q() && this.ah_1 > 0) {
      var tmp0 = this.lg_1;
      var tmp$ret$1;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.q();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$1 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = tmp0.f();
        while (_iterator__ex2g4s_0.g()) {
          var element = _iterator__ex2g4s_0.h();
          if (element.r14()) {
            tmp$ret$1 = false;
            break $l$block_0;
          }
        }
        tmp$ret$1 = true;
      }
      tmp = tmp$ret$1;
    } else {
      tmp = false;
    }
    if (tmp)
      this.ah_1 = 0;
    var inductionVariable_0 = 0;
    var last_0 = this.lg_1.i() - 1 | 0;
    if (inductionVariable_0 <= last_0)
      $l$loop: do {
        var r = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var l = this.lg_1.p(r);
        if (!l.s11_1)
          continue $l$loop;
        var cold = this.cg_1.fb_1[r] && !this.cg_1.p16(r);
        if (l.v11_1 > 0.5 && !cold) {
          l.v11_1 = 0.0;
          var inductionVariable_1 = 1;
          if (inductionVariable_1 <= 3)
            do {
              var s = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              this.jg_1.xl(Cue_THAW_getInstance(), l.h11_1[(imul(s, 36) / 4 | 0) - 1 | 0], l.i11_1[(imul(s, 36) / 4 | 0) - 1 | 0], l.j11_1[(imul(s, 36) / 4 | 0) - 1 | 0]);
            }
             while (inductionVariable_1 <= 3);
        }
        l.w11_1 = this.bg_1.xj_1[r] - this.cg_1.gb_1 | 0;
      }
       while (inductionVariable_0 <= last_0);
    shape(this);
    stand(this);
    this.ki_1.q19(dt);
    var _iterator__ex2g4s_1 = this.lg_1.f();
    while (_iterator__ex2g4s_1.g()) {
      var l_0 = _iterator__ex2g4s_1.h();
      if (l_0.s11_1) {
        l_0.c16(dt);
      }
    }
    landings(this);
    var _iterator__ex2g4s_2 = this.kg_1.f();
    while (_iterator__ex2g4s_2.g()) {
      var c = _iterator__ex2g4s_2.h();
      c.r19(dt);
    }
    var _iterator__ex2g4s_3 = this.ug_1.f();
    while (_iterator__ex2g4s_3.g()) {
      var b_0 = _iterator__ex2g4s_3.h();
      b_0.s19(dt, this.jg_1);
    }
    var tmp_1;
    var tmp_2;
    if (this.cg_1.ib() && this.yg_1.q() && this.li_1 < 0) {
      var tmp0_0 = this.mg_1;
      var tmp$ret$3;
      $l$block_2: {
        // Inline function 'kotlin.collections.none' call
        var tmp_3;
        if (isInterface(tmp0_0, Collection)) {
          tmp_3 = tmp0_0.q();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$3 = true;
          break $l$block_2;
        }
        var _iterator__ex2g4s_4 = tmp0_0.f();
        while (_iterator__ex2g4s_4.g()) {
          var element_0 = _iterator__ex2g4s_4.h();
          if (element_0.r1a() && element_0.u13_1) {
            tmp$ret$3 = false;
            break $l$block_2;
          }
        }
        tmp$ret$3 = true;
      }
      tmp_2 = tmp$ret$3;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      var tmp0_1 = this.lg_1;
      var tmp$ret$5;
      $l$block_4: {
        // Inline function 'kotlin.collections.none' call
        var tmp_4;
        if (isInterface(tmp0_1, Collection)) {
          tmp_4 = tmp0_1.q();
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$5 = true;
          break $l$block_4;
        }
        var _iterator__ex2g4s_5 = tmp0_1.f();
        while (_iterator__ex2g4s_5.g()) {
          var element_1 = _iterator__ex2g4s_5.h();
          if (element_1.r14()) {
            tmp$ret$5 = false;
            break $l$block_4;
          }
        }
        tmp$ret$5 = true;
      }
      tmp_1 = tmp$ret$5;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      if (this.fh_1 < 0.0) {
        this.fh_1 = 0.0;
        if (!this.pm()) {
          this.tg_1.k1e(0.25);
        }
      }
      this.fh_1 = this.fh_1 + dt;
    }
  };
  protoOf(KnotPlay).w14 = function (out) {
    var q = this.li_1;
    if (q < 0)
      return 0;
    var m = 0;
    var indexedObject = this.bg_1.ek_1[q];
    var inductionVariable = 0;
    var last = indexedObject.length;
    $l$loop: while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!this.cg_1.fb_1[r])
        continue $l$loop;
      var p = this.lg_1.p(r);
      var inductionVariable_0 = 0;
      var last_0 = this.lg_1.i() - 1 | 0;
      if (inductionVariable_0 <= last_0)
        $l$loop_1: do {
          var s = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (s === r || !this.cg_1.fb_1[s])
            continue $l$loop_1;
          var tmp0 = this.hh_1[r];
          var tmp$ret$0;
          $l$block: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s = tmp0.f();
            while (_iterator__ex2g4s.g()) {
              var element = _iterator__ex2g4s.h();
              if (element.n1c_1 === s || element.o1c_1 === s) {
                tmp$ret$0 = element;
                break $l$block;
              }
            }
            tmp$ret$0 = null;
          }
          var h = tmp$ret$0;
          if (!(h == null)) {
            if ((imul(2, m) + 2 | 0) > out.length)
              return m;
            out[imul(2, m)] = h.q1c_1;
            out[imul(2, m) + 1 | 0] = h.r1c_1;
            m = m + 1 | 0;
            continue $l$loop_1;
          }
          var c = meet(this, r, s);
          var inductionVariable_1 = 0;
          if (inductionVariable_1 < c)
            do {
              var i = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if ((imul(2, m) + 2 | 0) > out.length)
                return m;
              var j = coerceIn(numberToInt(this.ch_1[imul(2, i)]), 0, 34);
              var u = this.ch_1[imul(2, i)] - j;
              out[imul(2, m)] = mix(p.n11_1[j], p.n11_1[j + 1 | 0], u);
              out[imul(2, m) + 1 | 0] = mix(p.p11_1[j], p.p11_1[j + 1 | 0], u);
              m = m + 1 | 0;
            }
             while (inductionVariable_1 < c);
          if (c === 0 && this.bh_1[r]) {
            // Inline function 'kotlin.intArrayOf' call
            var indexedObject_0 = new Int32Array([this.bg_1.rj_1[s], this.bg_1.sj_1[s]]);
            var inductionVariable_2 = 0;
            var last_1 = indexedObject_0.length;
            $l$loop_2: while (inductionVariable_2 < last_1) {
              var e = indexedObject_0[inductionVariable_2];
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var g = this.mg_1.p(e);
              var tmp0_0 = until(1, 35);
              var tmp$ret$3;
              $l$block_0: {
                // Inline function 'kotlin.collections.minBy' call
                var iterator = tmp0_0.f();
                if (!iterator.g())
                  throw NoSuchElementException_init_$Create$();
                var minElem = iterator.h();
                if (!iterator.g()) {
                  tmp$ret$3 = minElem;
                  break $l$block_0;
                }
                var it = minElem;
                var minValue = hypot_0(p.n11_1[it] - g.p13_1, p.p11_1[it] - g.r13_1);
                do {
                  var e_0 = iterator.h();
                  var v = hypot_0(p.n11_1[e_0] - g.p13_1, p.p11_1[e_0] - g.r13_1);
                  if (compareTo_0(minValue, v) > 0) {
                    minElem = e_0;
                    minValue = v;
                  }
                }
                 while (iterator.g());
                tmp$ret$3 = minElem;
              }
              var i_0 = tmp$ret$3;
              if (hypot_0(p.n11_1[i_0] - g.p13_1, p.p11_1[i_0] - g.r13_1) < 0.5 + 0.02 && (imul(2, m) + 2 | 0) <= out.length) {
                out[imul(2, m)] = p.n11_1[i_0];
                out[imul(2, m) + 1 | 0] = p.p11_1[i_0];
                m = m + 1 | 0;
                break $l$loop_2;
              }
            }
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return m;
  };
  protoOf(KnotPlay).bf = function () {
    var tmp;
    var tmp_0;
    if (this.li_1 < 0 && this.yg_1.q()) {
      var tmp0 = this.mg_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.q();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.u13_1 && element.r1a()) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp_0 = tmp$ret$0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp0_0 = this.lg_1;
      var tmp$ret$2;
      $l$block_2: {
        // Inline function 'kotlin.collections.none' call
        var tmp_2;
        if (isInterface(tmp0_0, Collection)) {
          tmp_2 = tmp0_0.q();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$2 = true;
          break $l$block_2;
        }
        var _iterator__ex2g4s_0 = tmp0_0.f();
        while (_iterator__ex2g4s_0.g()) {
          var element_0 = _iterator__ex2g4s_0.h();
          if (element_0.s11_1 && element_0.r14()) {
            tmp$ret$2 = false;
            break $l$block_2;
          }
        }
        tmp$ret$2 = true;
      }
      tmp = tmp$ret$2;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(KnotPlay).ze = function () {
    return this.fh_1 > (this.pm() ? 0.35 : 0.9);
  };
  protoOf(KnotPlay).af = function () {
    return false;
  };
  function spare($this, hole) {
    var n = 0;
    var inductionVariable = 0;
    if (inductionVariable < hole)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.bb_1.yj_1[i] === 255) {
          n = n + 1 | 0;
        }
      }
       while (inductionVariable < hole);
    return n;
  }
  function reaches($this, q, hole, swapped) {
    var indexedObject = $this.bb_1.ek_1[q];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if ($this.bb_1.zj_1[r] > 0) {
        var o = $this.bb_1.z1d(r, q);
        var end = o === swapped ? $this.db_1[q] : $this.db_1[o];
        if ($this.a1e().l1e(hole, end) > $this.bb_1.zj_1[r])
          return false;
      }
    }
    return true;
  }
  function Companion_23() {
    Companion_instance_23 = this;
    this.m1e_1 = new Int32Array(0);
  }
  protoOf(Companion_23).n1e = function (t, was, now) {
    var up = (t + was | 0) + now | 0;
    var low = (t - was | 0) - now | 0;
    return Companion_instance_24.o1e(abs_0(low) < abs_0(up) ? low : up);
  };
  var Companion_instance_23;
  function Companion_getInstance_23() {
    if (Companion_instance_23 == null)
      new Companion_23();
    return Companion_instance_23;
  }
  function Tangle(k) {
    Companion_getInstance_23();
    this.bb_1 = k;
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.cb_1 = this.bb_1.ck_1.slice();
    var tmp_0 = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.db_1 = this.bb_1.qj_1.slice();
    var tmp_1 = this;
    var tmp_2 = 0;
    var tmp_3 = this.bb_1.pj_1.nk();
    var tmp_4 = new Int32Array(tmp_3);
    while (tmp_2 < tmp_3) {
      tmp_4[tmp_2] = -1;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.eb_1 = tmp_4;
    var tmp_5 = this;
    var tmp_6 = 0;
    var tmp_7 = this.bb_1.fk();
    var tmp_8 = booleanArray(tmp_7);
    while (tmp_6 < tmp_7) {
      tmp_8[tmp_6] = true;
      tmp_6 = tmp_6 + 1 | 0;
    }
    tmp_5.fb_1 = tmp_8;
    this.gb_1 = 0;
    this.hb_1 = 0;
    var inductionVariable = 0;
    var last = this.db_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.eb_1[this.db_1[q]] = q;
      }
       while (inductionVariable <= last);
  }
  protoOf(Tangle).a1e = function () {
    return this.bb_1.pj_1;
  };
  protoOf(Tangle).p1e = function (r, s) {
    return !(r === s) && this.a1e().q1e(this.db_1[this.bb_1.rj_1[r]], this.db_1[this.bb_1.sj_1[r]], this.db_1[this.bb_1.rj_1[s]], this.db_1[this.bb_1.sj_1[s]]);
  };
  protoOf(Tangle).i1d = function (r, s) {
    return this.a1e().r1e(this.db_1[this.bb_1.rj_1[r]], this.db_1[this.bb_1.sj_1[r]], this.db_1[this.bb_1.rj_1[s]], this.db_1[this.bb_1.sj_1[s]]);
  };
  protoOf(Tangle).j1d = function (r, s) {
    return this.cb_1[Companion_instance_24.m1b(r, s)];
  };
  protoOf(Tangle).t1a = function (r, s) {
    return !(r === s) && (this.bb_1.oj_1.equals(Rule_NET_getInstance()) ? this.p1e(r, s) : !(this.j1d(r, s) === 0));
  };
  protoOf(Tangle).s1a = function (r) {
    var n = 0;
    var inductionVariable = 0;
    var last = this.fb_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.fb_1[s] && this.t1a(r, s)) {
          n = n + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    return n;
  };
  protoOf(Tangle).qm = function () {
    var n = 0;
    var inductionVariable = 0;
    var last = this.fb_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.fb_1[r]) {
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < r)
            do {
              var s = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (this.fb_1[s] && this.t1a(r, s)) {
                n = n + 1 | 0;
              }
            }
             while (inductionVariable_0 < r);
        }
      }
       while (inductionVariable <= last);
    return n;
  };
  protoOf(Tangle).a1b = function () {
    var n = 0;
    if (!this.bb_1.oj_1.equals(Rule_NET_getInstance())) {
      var inductionVariable = 0;
      var last = this.fb_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var r = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (this.fb_1[r]) {
            var inductionVariable_0 = 0;
            if (inductionVariable_0 < r)
              do {
                var s = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                if (this.fb_1[s]) {
                  var tmp = n;
                  // Inline function 'kotlin.math.max' call
                  var b = abs_0(this.j1d(r, s)) - 1 | 0;
                  n = tmp + Math.max(0, b) | 0;
                }
              }
               while (inductionVariable_0 < r);
          }
        }
         while (inductionVariable <= last);
    }
    return n;
  };
  protoOf(Tangle).p16 = function (r) {
    return this.bb_1.xj_1[r] <= this.gb_1;
  };
  protoOf(Tangle).wk = function (hole) {
    // Inline function 'kotlin.let' call
    var it = this.bb_1.yj_1[hole];
    return it === 255 ? spare(this, hole) < this.hb_1 : it <= this.gb_1;
  };
  protoOf(Tangle).yl = function () {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = this.bb_1.yj_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element === 255) {
        count = count + 1 | 0;
      }
    }
    return count - this.hb_1 | 0;
  };
  protoOf(Tangle).lj = function () {
    if (this.yl() <= 0)
      return false;
    this.hb_1 = this.hb_1 + 1 | 0;
    return true;
  };
  protoOf(Tangle).do = function (q) {
    var tmp;
    if (this.db_1[q] >= 0 && !this.bb_1.wj_1[q]) {
      var tmp0 = this.bb_1.ek_1[q];
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (!this.p16(element)) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Tangle).gk = function (q, hole) {
    if (this.db_1[q] === hole || !this.do(q) || !this.wk(hole))
      return false;
    var w = this.eb_1[hole];
    if (w < 0)
      return reaches(this, q, hole, -1);
    return !this.bb_1.oj_1.equals(Rule_UNTIE_getInstance()) && this.do(w) && reaches(this, q, hole, w) && reaches(this, w, this.db_1[q], q);
  };
  protoOf(Tangle).mb = function (q, hole) {
    var from = this.db_1[q];
    var w = this.eb_1[hole];
    var r = this.bb_1.dk_1[q];
    var v = w >= 0 ? this.bb_1.dk_1[w] : -1;
    var wind = !this.bb_1.oj_1.equals(Rule_NET_getInstance());
    if (wind && !(v === r)) {
      var inductionVariable = 0;
      var last = this.fb_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var s = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (this.fb_1[s] && !(s === r) && !(s === v)) {
            var _array__4zh2yp = this.cb_1;
            var _index_0__fvwizt = Companion_instance_24.m1b(r, s);
            _array__4zh2yp[_index_0__fvwizt] = _array__4zh2yp[_index_0__fvwizt] - this.i1d(r, s) | 0;
            if (v >= 0) {
              var _array__4zh2yp_0 = this.cb_1;
              var _index_0__fvwizt_0 = Companion_instance_24.m1b(v, s);
              _array__4zh2yp_0[_index_0__fvwizt_0] = _array__4zh2yp_0[_index_0__fvwizt_0] - this.i1d(v, s) | 0;
            }
          }
        }
         while (inductionVariable <= last);
    }
    var was = wind && v >= 0 && !(v === r) ? this.i1d(r, v) : 0;
    this.eb_1[from] = w;
    if (w >= 0) {
      this.db_1[w] = from;
    }
    this.db_1[q] = hole;
    this.eb_1[hole] = q;
    if (!wind)
      return Unit_instance;
    if (v === r) {
      var inductionVariable_0 = 0;
      var last_0 = this.fb_1.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var s_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!(s_0 === r)) {
            var _array__4zh2yp_1 = this.cb_1;
            var _index_0__fvwizt_1 = Companion_instance_24.m1b(r, s_0);
            _array__4zh2yp_1[_index_0__fvwizt_1] = imul(_array__4zh2yp_1[_index_0__fvwizt_1], -1);
          }
        }
         while (inductionVariable_0 <= last_0);
      return Unit_instance;
    }
    var inductionVariable_1 = 0;
    var last_1 = this.fb_1.length - 1 | 0;
    if (inductionVariable_1 <= last_1)
      do {
        var s_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (this.fb_1[s_1] && !(s_1 === r) && !(s_1 === v)) {
          var i = Companion_instance_24.m1b(r, s_1);
          this.cb_1[i] = Companion_instance_24.o1e(this.cb_1[i] + this.i1d(r, s_1) | 0);
          if (v >= 0) {
            var j = Companion_instance_24.m1b(v, s_1);
            this.cb_1[j] = Companion_instance_24.o1e(this.cb_1[j] + this.i1d(v, s_1) | 0);
          }
        }
      }
       while (inductionVariable_1 <= last_1);
    if (v >= 0) {
      var i_0 = Companion_instance_24.m1b(r, v);
      this.cb_1[i_0] = Companion_getInstance_23().n1e(this.cb_1[i_0], was, this.i1d(r, v));
    }
  };
  protoOf(Tangle).c1b = function () {
    var tmp;
    if (this.bb_1.oj_1.equals(Rule_NET_getInstance())) {
      tmp = Companion_getInstance_23().m1e_1;
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices_1(this.fb_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var inductionVariable = tmp0.t_1;
      var last = tmp0.u_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (this.fb_1[it] && this.p16(it) && this.s1a(it) === 0) {
            destination.n(element);
          }
        }
         while (!(element === last));
      var o = toIntArray(destination);
      tmp = o;
    }
    return tmp;
  };
  protoOf(Tangle).mj = function (r) {
    this.fb_1[r] = false;
    this.gb_1 = this.gb_1 + 1 | 0;
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([this.bb_1.rj_1[r], this.bb_1.sj_1[r]]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var q = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp0 = this.bb_1.ek_1[q];
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable_0 = 0;
        var last_0 = tmp0.length;
        while (inductionVariable_0 < last_0) {
          var element = tmp0[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (this.fb_1[element]) {
            tmp$ret$1 = false;
            break $l$block;
          }
        }
        tmp$ret$1 = true;
      }
      if (tmp$ret$1) {
        this.eb_1[this.db_1[q]] = -1;
        this.db_1[q] = -1;
      }
    }
  };
  protoOf(Tangle).nb = function () {
    while (true) {
      var l = this.c1b();
      // Inline function 'kotlin.collections.isEmpty' call
      if (l.length === 0)
        return Unit_instance;
      var inductionVariable = 0;
      var last = l.length;
      while (inductionVariable < last) {
        var r = l[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        this.mj(r);
      }
    }
  };
  protoOf(Tangle).ib = function () {
    var tmp;
    if (this.bb_1.oj_1.equals(Rule_NET_getInstance())) {
      tmp = this.qm() === 0;
    } else {
      var tmp0 = this.fb_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  };
  protoOf(Tangle).am = function () {
    var t = new Tangle(this.bb_1);
    t.i1e(this);
    return t;
  };
  protoOf(Tangle).i1e = function (o) {
    var tmp0 = o.cb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.cb_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = o.db_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.db_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = o.eb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.eb_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var tmp0_2 = o.fb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_2 = this.fb_1;
    var endIndex_2 = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_2, 0, 0, endIndex_2);
    this.gb_1 = o.gb_1;
    this.hb_1 = o.hb_1;
  };
  function Companion_24() {
    this.k1b_1 = 255;
    this.l1b_1 = 4;
  }
  protoOf(Companion_24).m1b = function (r, s) {
    return r > s ? (imul(r, r - 1 | 0) / 2 | 0) + s | 0 : (imul(s, s - 1 | 0) / 2 | 0) + r | 0;
  };
  protoOf(Companion_24).o1e = function (t) {
    return t > 4 ? t - 2 | 0 : t < -4 ? t + 2 | 0 : t;
  };
  var Companion_instance_24;
  function Companion_getInstance_24() {
    return Companion_instance_24;
  }
  function Knot(number, rule, holes, start, a, b, color, hard, par, fixed, ice, lock, reach, goal, twist, clock) {
    fixed = fixed === VOID ? booleanArray(start.length) : fixed;
    ice = ice === VOID ? new Int32Array(a.length) : ice;
    lock = lock === VOID ? new Int32Array(holes.nk()) : lock;
    reach = reach === VOID ? new Int32Array(a.length) : reach;
    goal = goal === VOID ? null : goal;
    twist = twist === VOID ? null : twist;
    clock = clock === VOID ? 0 : clock;
    this.nj_1 = number;
    this.oj_1 = rule;
    this.pj_1 = holes;
    this.qj_1 = start;
    this.rj_1 = a;
    this.sj_1 = b;
    this.tj_1 = color;
    this.uj_1 = hard;
    this.vj_1 = par;
    this.wj_1 = fixed;
    this.xj_1 = ice;
    this.yj_1 = lock;
    this.zj_1 = reach;
    this.ak_1 = goal;
    this.bk_1 = clock;
    var tmp = this;
    var tmp_0;
    if (twist == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(imul(this.rj_1.length, this.rj_1.length - 1 | 0) / 2 | 0);
      if (!this.oj_1.equals(Rule_NET_getInstance())) {
        var inductionVariable = 0;
        var last = this.rj_1.length - 1 | 0;
        if (inductionVariable <= last)
          do {
            var r = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var inductionVariable_0 = 0;
            if (inductionVariable_0 < r)
              do {
                var s = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                this_0[Companion_instance_24.m1b(r, s)] = this.pj_1.r1e(this.qj_1[this.rj_1[r]], this.qj_1[this.sj_1[r]], this.qj_1[this.rj_1[s]], this.qj_1[this.sj_1[s]]);
              }
               while (inductionVariable_0 < r);
          }
           while (inductionVariable <= last);
      }
      tmp_0 = this_0;
    } else {
      tmp_0 = twist;
    }
    tmp.ck_1 = tmp_0;
    var tmp_1 = this;
    var tmp_2 = 0;
    var tmp_3 = this.hk();
    var tmp_4 = new Int32Array(tmp_3);
    while (tmp_2 < tmp_3) {
      var tmp_5 = tmp_2;
      var tmp0 = get_indices(this.rj_1);
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.first' call
        var inductionVariable_1 = tmp0.t_1;
        var last_0 = tmp0.u_1;
        if (inductionVariable_1 <= last_0)
          do {
            var element = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var it = element;
            if (this.rj_1[it] === tmp_5 || this.sj_1[it] === tmp_5) {
              tmp$ret$3 = element;
              break $l$block;
            }
          }
           while (!(element === last_0));
        throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
      }
      tmp_4[tmp_5] = tmp$ret$3;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.dk_1 = tmp_4;
    var tmp_6 = this;
    var tmp_7 = 0;
    var tmp_8 = this.hk();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_9 = Array(tmp_8);
    while (tmp_7 < tmp_8) {
      var tmp_10 = tmp_7;
      // Inline function 'kotlin.collections.filter' call
      var tmp0_0 = get_indices(this.rj_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var inductionVariable_2 = tmp0_0.t_1;
      var last_1 = tmp0_0.u_1;
      if (inductionVariable_2 <= last_1)
        do {
          var element_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var it_0 = element_0;
          if (this.rj_1[it_0] === tmp_10 || this.sj_1[it_0] === tmp_10) {
            destination.n(element_0);
          }
        }
         while (!(element_0 === last_1));
      tmp_9[tmp_10] = toIntArray(destination);
      tmp_7 = tmp_7 + 1 | 0;
    }
    tmp_6.ek_1 = tmp_9;
  }
  protoOf(Knot).hk = function () {
    return this.qj_1.length;
  };
  protoOf(Knot).fk = function () {
    return this.rj_1.length;
  };
  protoOf(Knot).z1d = function (r, q) {
    return this.rj_1[r] === q ? this.sj_1[r] : this.rj_1[r];
  };
  var static_init_called_8;
  function static_init_8() {
    if (static_init_called_8)
      return Unit_instance;
    static_init_called_8 = true;
    Rule_UNTIE_instance = new Rule('UNTIE', 0);
    Rule_SWAP_instance = new Rule('SWAP', 1);
    Rule_NET_instance = new Rule('NET', 2);
  }
  var Rule_UNTIE_instance;
  var Rule_SWAP_instance;
  var Rule_NET_instance;
  function values_0() {
    static_init_8();
    return [Rule_UNTIE_getInstance(), Rule_SWAP_getInstance(), Rule_NET_getInstance()];
  }
  function get_entries_0() {
    static_init_8();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function Rule(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Move(q, hole) {
    this.kb_1 = q;
    this.lb_1 = hole;
  }
  function moved_0($this, k, r, q, w) {
    return k.rj_1[r] === q || k.sj_1[r] === q || (w >= 0 && (k.rj_1[r] === w || k.sj_1[r] === w));
  }
  function fits($this, k, at, q) {
    var indexedObject = k.ek_1[q];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var r = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (k.zj_1[r] > 0 && k.pj_1.l1e(at[k.rj_1[r]], at[k.sj_1[r]]) > k.zj_1[r])
        return false;
    }
    return true;
  }
  function tie($this, r, o, was, now, cnt) {
    if (!(was === now)) {
      var d = now ? 1 : -1;
      cnt[r] = toByte(cnt[r] + d | 0);
      cnt[o] = toByte(cnt[o] + d | 0);
    }
  }
  function extra($this, t) {
    // Inline function 'kotlin.math.max' call
    var b = (t < 0 ? -t | 0 : t) - 1 | 0;
    return Math.max(0, b);
  }
  function hash_0($this, k, at, tw) {
    var v = new Long(-27, 262143);
    if (k.oj_1.equals(Rule_NET_getInstance())) {
      var inductionVariable = 0;
      var last = at.length;
      while (inductionVariable < last) {
        var x = at[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.Long.plus' call
        var this_0 = multiply(v, new Long(1000003, 0));
        v = add(this_0, fromInt(x));
      }
    } else {
      var inductionVariable_0 = 0;
      var last_0 = k.fk();
      if (inductionVariable_0 < last_0)
        do {
          var r = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var x_0 = at[k.rj_1[r]];
          var y = at[k.sj_1[r]];
          var tmp;
          if (k.wj_1[k.rj_1[r]] || k.wj_1[k.sj_1[r]]) {
            // Inline function 'kotlin.Long.plus' call
            var this_1 = multiply(v, new Long(1000003, 0));
            var tmp$ret$1 = add(this_1, fromInt(x_0));
            // Inline function 'kotlin.Long.plus' call
            var this_2 = multiply(tmp$ret$1, new Long(1000003, 0));
            tmp = add(this_2, fromInt(y));
          } else {
            var tmp0 = multiply(v, new Long(1000003, 0));
            // Inline function 'kotlin.math.min' call
            // Inline function 'kotlin.Long.plus' call
            var other = Math.min(x_0, y);
            var tmp$ret$4 = add(tmp0, fromInt(other));
            var tmp0_0 = multiply(tmp$ret$4, new Long(1000003, 0));
            // Inline function 'kotlin.math.max' call
            // Inline function 'kotlin.Long.plus' call
            var other_0 = Math.max(x_0, y);
            tmp = add(tmp0_0, fromInt(other_0));
          }
          v = tmp;
        }
         while (inductionVariable_0 < last_0);
    }
    if (!k.oj_1.equals(Rule_NET_getInstance())) {
      var inductionVariable_1 = 0;
      var last_1 = k.fk();
      if (inductionVariable_1 < last_1)
        $l$loop: do {
          var r_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (at[k.rj_1[r_0]] < 0)
            continue $l$loop;
          var f = at[k.rj_1[r_0]] < at[k.sj_1[r_0]];
          var inductionVariable_2 = 0;
          if (inductionVariable_2 < r_0)
            do {
              var s = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var t = tw[Companion_instance_24.m1b(r_0, s)];
              if (!(t === 0) && at[k.rj_1[s]] >= 0) {
                var tmp0_1 = multiply(v, new Long(1000003, 0));
                // Inline function 'kotlin.Long.plus' call
                var other_1 = imul(r_0, 32);
                // Inline function 'kotlin.Long.plus' call
                var this_3 = add(tmp0_1, fromInt(other_1));
                var tmp$ret$8 = add(this_3, fromInt(s));
                var tmp0_2 = multiply(tmp$ret$8, new Long(31, 0));
                // Inline function 'kotlin.Long.plus' call
                var other_2 = f === at[k.rj_1[s]] < at[k.sj_1[s]] ? t : -t | 0;
                v = add(tmp0_2, fromInt(other_2));
              }
            }
             while (inductionVariable_2 < r_0);
        }
         while (inductionVariable_1 < last_1);
    }
    return bitwiseXor(v, shiftRightUnsigned(v, 29));
  }
  function sam$kotlin_Comparator$0_2(function_0) {
    this.s1e_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).l6 = function (a, b) {
    return this.s1e_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.l6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).a2 = function () {
    return this.s1e_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function Untier$solve$Node(at, cnt, tw, knots, gone, parent, q, hole, score) {
    this.t1e_1 = at;
    this.u1e_1 = cnt;
    this.v1e_1 = tw;
    this.w1e_1 = knots;
    this.x1e_1 = gone;
    this.y1e_1 = parent;
    this.z1e_1 = q;
    this.a1f_1 = hole;
    this.b1f_1 = score;
  }
  function solve$live(k, at, r) {
    return at[k.rj_1[r]] >= 0;
  }
  function solve$open(k, $from, i, gone) {
    // Inline function 'kotlin.let' call
    var it = k.yj_1[i];
    return it === 255 ? $from.wk(i) : it <= gone;
  }
  function solve$wind(k, nw, h, na, nc, knots, s, r, o) {
    var a = k.rj_1[r];
    var b = k.sj_1[r];
    var c = s.t1e_1[k.rj_1[o]];
    var d = s.t1e_1[k.sj_1[o]];
    var i = Companion_instance_24.m1b(r, o);
    var t = nw[i];
    var u = Companion_instance_24.o1e((t + h.r1e(na[a], na[b], c, d) | 0) - h.r1e(s.t1e_1[a], s.t1e_1[b], c, d) | 0);
    tie(Untier_instance, r, o, !(t === 0), !(u === 0), nc);
    nw[i] = toByte(u);
    knots._v = knots._v + (extra(Untier_instance, u) - extra(Untier_instance, t) | 0) | 0;
  }
  function Untier$solve$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.b1f_1;
    var tmp$ret$2 = b.b1f_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function Untier$solve$lambda_0(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.b1f_1;
    var tmp$ret$2 = b.b1f_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function Untier() {
  }
  protoOf(Untier).c1f = function (from, width, depth) {
    var k = from.bb_1;
    var h = k.pj_1;
    var n = k.fk();
    var m = k.hk();
    var net = k.oj_1.equals(Rule_NET_getInstance());
    var swap = !k.oj_1.equals(Rule_UNTIE_getInstance());
    if (from.ib())
      return emptyList();
    var who = new Int32Array(h.nk());
    var tmp = 0;
    var tmp_0 = new Int8Array(m);
    while (tmp < m) {
      var tmp_1 = tmp;
      tmp_0[tmp_1] = toByte(from.db_1[tmp_1]);
      tmp = tmp + 1 | 0;
    }
    var first = tmp_0;
    var tmp_2 = 0;
    var tmp_3 = new Int8Array(n);
    while (tmp_2 < n) {
      var tmp_4 = tmp_2;
      tmp_3[tmp_4] = from.fb_1[tmp_4] ? toByte(from.s1a(tmp_4)) : 0;
      tmp_2 = tmp_2 + 1 | 0;
    }
    var c0 = tmp_3;
    var tmp_5 = 0;
    var tmp_6 = k.ck_1.length;
    var tmp_7 = new Int8Array(tmp_6);
    while (tmp_5 < tmp_6) {
      var tmp_8 = tmp_5;
      tmp_7[tmp_8] = toByte(from.cb_1[tmp_8]);
      tmp_5 = tmp_5 + 1 | 0;
    }
    var w0 = tmp_7;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < r)
          do {
            var s = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (net || !from.fb_1[r] || !from.fb_1[s]) {
              w0[Companion_instance_24.m1b(r, s)] = 0;
            }
          }
           while (inductionVariable_0 < r);
      }
       while (inductionVariable < n);
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var inductionVariable_1 = 0;
    var last_0 = w0.length;
    while (inductionVariable_1 < last_0) {
      var element = w0[inductionVariable_1];
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var tmp_9 = sum;
      sum = tmp_9 + extra(Untier_instance, element) | 0;
    }
    var tmp$ret$3 = sum;
    var beam = listOf(new Untier$solve$Node(first, c0, w0, tmp$ret$3, from.gb_1, null, -1, -1, 0));
    var seen = HashSet_init_$Create$();
    seen.n(hash_0(this, k, first, w0));
    var na = new Int8Array(m);
    var nc = new Int8Array(n);
    var nw = new Int8Array(w0.length);
    var knots = {_v: 0};
    // Inline function 'kotlin.repeat' call
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < depth)
      do {
        var index = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var next = ArrayList_init_$Create$();
        var worst = 2147483647;
        var _iterator__ex2g4s = beam.f();
        while (_iterator__ex2g4s.g()) {
          var s_0 = _iterator__ex2g4s.h();
          fill(who, -1);
          var inductionVariable_3 = 0;
          if (inductionVariable_3 < m)
            do {
              var q = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + 1 | 0;
              if (s_0.t1e_1[q] >= 0) {
                who[s_0.t1e_1[q]] = q;
              }
            }
             while (inductionVariable_3 < m);
          var inductionVariable_4 = 0;
          if (inductionVariable_4 < m)
            $l$loop: do {
              var q_0 = inductionVariable_4;
              inductionVariable_4 = inductionVariable_4 + 1 | 0;
              var tmp_10;
              if (s_0.t1e_1[q_0] < 0 || k.wj_1[q_0]) {
                tmp_10 = true;
              } else {
                var tmp0 = k.ek_1[q_0];
                var tmp$ret$7;
                $l$block: {
                  // Inline function 'kotlin.collections.any' call
                  var inductionVariable_5 = 0;
                  var last_1 = tmp0.length;
                  while (inductionVariable_5 < last_1) {
                    var element_0 = tmp0[inductionVariable_5];
                    inductionVariable_5 = inductionVariable_5 + 1 | 0;
                    if (k.xj_1[element_0] > s_0.x1e_1) {
                      tmp$ret$7 = true;
                      break $l$block;
                    }
                  }
                  tmp$ret$7 = false;
                }
                tmp_10 = tmp$ret$7;
              }
              if (tmp_10)
                continue $l$loop;
              var inductionVariable_6 = 0;
              var last_2 = h.nk();
              if (inductionVariable_6 < last_2)
                $l$loop_9: do {
                  var g = inductionVariable_6;
                  inductionVariable_6 = inductionVariable_6 + 1 | 0;
                  var w = who[g];
                  if (g === s_0.t1e_1[q_0] || !solve$open(k, from, g, s_0.x1e_1))
                    continue $l$loop_9;
                  if (w >= 0) {
                    var tmp_11;
                    if (!swap || w < q_0 || k.wj_1[w]) {
                      tmp_11 = true;
                    } else {
                      var tmp0_0 = k.ek_1[w];
                      var tmp$ret$9;
                      $l$block_0: {
                        // Inline function 'kotlin.collections.any' call
                        var inductionVariable_7 = 0;
                        var last_3 = tmp0_0.length;
                        while (inductionVariable_7 < last_3) {
                          var element_1 = tmp0_0[inductionVariable_7];
                          inductionVariable_7 = inductionVariable_7 + 1 | 0;
                          if (k.xj_1[element_1] > s_0.x1e_1) {
                            tmp$ret$9 = true;
                            break $l$block_0;
                          }
                        }
                        tmp$ret$9 = false;
                      }
                      tmp_11 = tmp$ret$9;
                    }
                    if (tmp_11)
                      continue $l$loop_9;
                  }
                  // Inline function 'kotlin.collections.copyInto' call
                  var this_0 = s_0.t1e_1;
                  var endIndex = this_0.length;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_12 = this_0;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  arrayCopy(tmp_12, na, 0, 0, endIndex);
                  // Inline function 'kotlin.collections.copyInto' call
                  var this_1 = s_0.u1e_1;
                  var endIndex_0 = this_1.length;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_13 = this_1;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  arrayCopy(tmp_13, nc, 0, 0, endIndex_0);
                  // Inline function 'kotlin.collections.copyInto' call
                  var this_2 = s_0.v1e_1;
                  var endIndex_1 = this_2.length;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_14 = this_2;
                  // Inline function 'kotlin.js.unsafeCast' call
                  // Inline function 'kotlin.js.asDynamic' call
                  arrayCopy(tmp_14, nw, 0, 0, endIndex_1);
                  knots._v = s_0.w1e_1;
                  na[q_0] = toByte(g);
                  if (w >= 0) {
                    na[w] = s_0.t1e_1[q_0];
                  }
                  if (!fits(Untier_instance, k, na, q_0) || (w >= 0 && !fits(Untier_instance, k, na, w)))
                    continue $l$loop_9;
                  if (!net) {
                    var r_0 = k.dk_1[q_0];
                    var v = w >= 0 ? k.dk_1[w] : -1;
                    if (v === r_0)
                      continue $l$loop_9;
                    var inductionVariable_8 = 0;
                    if (inductionVariable_8 < n)
                      do {
                        var o = inductionVariable_8;
                        inductionVariable_8 = inductionVariable_8 + 1 | 0;
                        if (!(o === r_0) && !(o === v) && solve$live(k, s_0.t1e_1, o)) {
                          solve$wind(k, nw, h, na, nc, knots, s_0, r_0, o);
                          if (v >= 0) {
                            solve$wind(k, nw, h, na, nc, knots, s_0, v, o);
                          }
                        }
                      }
                       while (inductionVariable_8 < n);
                    if (v >= 0) {
                      var i = Companion_instance_24.m1b(r_0, v);
                      var t = nw[i];
                      var a = k.rj_1[r_0];
                      var b = k.sj_1[r_0];
                      var c = k.rj_1[v];
                      var d = k.sj_1[v];
                      var u = Companion_getInstance_23().n1e(t, h.r1e(s_0.t1e_1[a], s_0.t1e_1[b], s_0.t1e_1[c], s_0.t1e_1[d]), h.r1e(na[a], na[b], na[c], na[d]));
                      tie(Untier_instance, r_0, v, !(t === 0), !(u === 0), nc);
                      nw[i] = toByte(u);
                      knots._v = knots._v + (extra(Untier_instance, u) - extra(Untier_instance, t) | 0) | 0;
                    }
                  } else {
                    var inductionVariable_9 = 0;
                    if (inductionVariable_9 <= 1)
                      $l$loop_4: do {
                        var z = inductionVariable_9;
                        inductionVariable_9 = inductionVariable_9 + 1 | 0;
                        var e = z === 0 ? q_0 : w;
                        if (e < 0)
                          continue $l$loop_4;
                        var indexedObject = k.ek_1[e];
                        var inductionVariable_10 = 0;
                        var last_4 = indexedObject.length;
                        $l$loop_5: while (inductionVariable_10 < last_4) {
                          var r_1 = indexedObject[inductionVariable_10];
                          inductionVariable_10 = inductionVariable_10 + 1 | 0;
                          if (z === 1 && (k.rj_1[r_1] === q_0 || k.sj_1[r_1] === q_0))
                            continue $l$loop_5;
                          var inductionVariable_11 = 0;
                          if (inductionVariable_11 < n)
                            $l$loop_7: do {
                              var o_0 = inductionVariable_11;
                              inductionVariable_11 = inductionVariable_11 + 1 | 0;
                              if (o_0 === r_1 || !solve$live(k, s_0.t1e_1, o_0))
                                continue $l$loop_7;
                              var both = moved_0(Untier_instance, k, o_0, q_0, w);
                              if (both && o_0 < r_1)
                                continue $l$loop_7;
                              var was = h.q1e(s_0.t1e_1[k.rj_1[r_1]], s_0.t1e_1[k.sj_1[r_1]], s_0.t1e_1[k.rj_1[o_0]], s_0.t1e_1[k.sj_1[o_0]]);
                              var now = h.q1e(na[k.rj_1[r_1]], na[k.sj_1[r_1]], na[k.rj_1[o_0]], na[k.sj_1[o_0]]);
                              if (!(was === now)) {
                                var d_0 = now ? 1 : -1;
                                nc[r_1] = toByte(nc[r_1] + d_0 | 0);
                                nc[o_0] = toByte(nc[o_0] + d_0 | 0);
                              }
                            }
                             while (inductionVariable_11 < n);
                        }
                      }
                       while (inductionVariable_9 <= 1);
                  }
                  var gone = s_0.x1e_1;
                  if (!net) {
                    var again = true;
                    while (again) {
                      again = false;
                      var before = gone;
                      var inductionVariable_12 = 0;
                      if (inductionVariable_12 < n)
                        do {
                          var r_2 = inductionVariable_12;
                          inductionVariable_12 = inductionVariable_12 + 1 | 0;
                          if (na[k.rj_1[r_2]] >= 0 && nc[r_2] === 0 && k.xj_1[r_2] <= before) {
                            na[k.rj_1[r_2]] = -1;
                            na[k.sj_1[r_2]] = -1;
                            gone = gone + 1 | 0;
                            again = true;
                          }
                        }
                         while (inductionVariable_12 < n);
                    }
                  }
                  var sum_0 = 0;
                  var left = 0;
                  var inductionVariable_13 = 0;
                  if (inductionVariable_13 < n)
                    do {
                      var r_3 = inductionVariable_13;
                      inductionVariable_13 = inductionVariable_13 + 1 | 0;
                      if (na[k.rj_1[r_3]] >= 0) {
                        sum_0 = sum_0 + nc[r_3] | 0;
                        left = left + 1 | 0;
                      }
                    }
                     while (inductionVariable_13 < n);
                  if (net ? sum_0 === 0 : left === 0) {
                    var o_1 = ArrayList_init_$Create$();
                    o_1.n(new Move(q_0, g));
                    var p = s_0;
                    while (!(p == null) && p.z1e_1 >= 0) {
                      o_1.n(new Move(p.z1e_1, p.a1f_1));
                      p = p.y1e_1;
                    }
                    return asReversed(o_1);
                  }
                  var score = net ? imul(sum_0, 4) : (imul(sum_0, 2) + imul(left, 7) | 0) + imul(knots._v, 3) | 0;
                  if (score > worst)
                    continue $l$loop_9;
                  if (!seen.n(hash_0(Untier_instance, k, na, nw)))
                    continue $l$loop_9;
                  // Inline function 'kotlin.collections.copyOf' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_15 = na.slice();
                  // Inline function 'kotlin.collections.copyOf' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp_16 = nc.slice();
                  // Inline function 'kotlin.collections.copyOf' call
                  // Inline function 'kotlin.js.asDynamic' call
                  var tmp$ret$30 = nw.slice();
                  next.n(new Untier$solve$Node(tmp_15, tmp_16, tmp$ret$30, knots._v, gone, s_0, q_0, g, score));
                }
                 while (inductionVariable_6 < last_2);
            }
             while (inductionVariable_4 < m);
          if (next.i() > imul(width, 6)) {
            // Inline function 'kotlin.collections.sortBy' call
            if (next.i() > 1) {
              // Inline function 'kotlin.comparisons.compareBy' call
              var tmp_17 = Untier$solve$lambda;
              var tmp$ret$33 = new sam$kotlin_Comparator$0_2(tmp_17);
              sortWith_0(next, tmp$ret$33);
            }
            while (next.i() > width) {
              next.l2(next.i() - 1 | 0);
            }
            worst = last(next).b1f_1;
          }
        }
        if (next.q())
          return null;
        if (next.i() > width) {
          // Inline function 'kotlin.collections.sortBy' call
          if (next.i() > 1) {
            // Inline function 'kotlin.comparisons.compareBy' call
            var tmp_18 = Untier$solve$lambda_0;
            var tmp$ret$35 = new sam$kotlin_Comparator$0_2(tmp_18);
            sortWith_0(next, tmp$ret$35);
          }
        }
        beam = next.i() > width ? toList(next.c3(0, width)) : next;
      }
       while (inductionVariable_2 < depth);
    return null;
  };
  protoOf(Untier).d1f = function (from, width, depth, $super) {
    depth = depth === VOID ? 140 : depth;
    return $super === VOID ? this.c1f(from, width, depth) : $super.c1f.call(this, from, width, depth);
  };
  protoOf(Untier).jb = function (t, width) {
    if (t.ib())
      return null;
    if (!t.bb_1.oj_1.equals(Rule_NET_getInstance())) {
      var tmp0_safe_receiver = this.d1f(t, width);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : firstOrNull(tmp0_safe_receiver);
      var tmp;
      if (tmp1_elvis_lhs == null) {
        var tmp2_safe_receiver = this.d1f(t, imul(width, 5));
        tmp = tmp2_safe_receiver == null ? null : firstOrNull(tmp2_safe_receiver);
      } else {
        tmp = tmp1_elvis_lhs;
      }
      var tmp3_elvis_lhs = tmp;
      var tmp_0;
      if (tmp3_elvis_lhs == null) {
        var tmp4_safe_receiver = this.d1f(t, imul(width, 20));
        tmp_0 = tmp4_safe_receiver == null ? null : firstOrNull(tmp4_safe_receiver);
      } else {
        tmp_0 = tmp3_elvis_lhs;
      }
      return tmp_0;
    }
    var tmp5_safe_receiver = this.c1f(t, 60, 3);
    var tmp6_safe_receiver = tmp5_safe_receiver == null ? null : firstOrNull(tmp5_safe_receiver);
    if (tmp6_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp6_safe_receiver;
    }
    var tmp7_elvis_lhs = t.bb_1.ak_1;
    var tmp_1;
    if (tmp7_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp7_elvis_lhs;
    }
    var goal = tmp_1;
    var best = null;
    var low = 2147483647;
    var inductionVariable = 0;
    var last = goal.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(t.db_1[q] === goal[q]) && t.gk(q, goal[q])) {
          var c = t.am();
          c.mb(q, goal[q]);
          var tmp_2 = imul(c.qm(), 2);
          var tmp_3;
          // Inline function 'kotlin.let' call
          var it = t.eb_1[goal[q]];
          if (it >= 0 && goal[it] === t.db_1[q]) {
            tmp_3 = 1;
          } else {
            tmp_3 = 0;
          }
          var s = tmp_2 - tmp_3 | 0;
          if (s < low) {
            low = s;
            best = new Move(q, goal[q]);
          }
        }
      }
       while (inductionVariable <= last);
    return best;
  };
  protoOf(Untier).xm = function (t, width, $super) {
    width = width === VOID ? t.bb_1.fk() > 12 ? 36 : 70 : width;
    return $super === VOID ? this.jb(t, width) : $super.jb.call(this, t, width);
  };
  var Untier_instance;
  function Untier_getInstance() {
    return Untier_instance;
  }
  function look_0($this, a, b, c, d) {
    var k = imul($this.m1b(a, b), $this.lk_1) + $this.m1b(c, d) | 0;
    var v = $this.mk_1[k];
    if (!(v === 0))
      return v;
    // Inline function 'kotlin.math.max' call
    var h = Math.max(a, b);
    // Inline function 'kotlin.math.min' call
    var l = Math.min(a, b);
    // Inline function 'kotlin.math.max' call
    var m = Math.max(c, d);
    // Inline function 'kotlin.math.min' call
    var n = Math.min(c, d);
    var tmp;
    if (h === m || h === n || l === m || l === n) {
      tmp = 0;
    } else {
      var s2 = $this.b1e(h, l, n);
      tmp = $this.b1e(h, l, m) === s2 || $this.b1e(m, n, h) === $this.b1e(m, n, l) ? 0 : s2;
    }
    var o = tmp;
    var t = measure($this, a, b, c, d) ? 3 : 0;
    $this.mk_1[k] = toByte((o + 2 | 0) + t | 0);
    $this.mk_1[imul($this.m1b(c, d), $this.lk_1) + $this.m1b(a, b) | 0] = toByte((2 - o | 0) + t | 0);
    return $this.mk_1[k];
  }
  function measure($this, a, b, c, d) {
    if (a === c || a === d || b === c || b === d) {
      var s = a === c || a === d ? a : b;
      var p = s === a ? b : a;
      var q = s === c ? d : c;
      return p === q || near($this, p, c, d) || near($this, q, a, b);
    }
    var s1 = side($this, a, b, c);
    var s2 = side($this, a, b, d);
    var s3 = side($this, c, d, a);
    var s4 = side($this, c, d, b);
    return !(s1 > 0 === s2 > 0) && !(s3 > 0 === s4 > 0) && !(s1 === 0) && !(s2 === 0) && !(s3 === 0) && !(s4 === 0) || near($this, a, c, d) || near($this, b, c, d) || near($this, c, a, b) || near($this, d, a, b);
  }
  function side($this, a, b, p) {
    return imul($this.ik_1[b] - $this.ik_1[a] | 0, $this.jk_1[p] - $this.jk_1[a] | 0) - imul($this.jk_1[b] - $this.jk_1[a] | 0, $this.ik_1[p] - $this.ik_1[a] | 0) | 0;
  }
  function near($this, p, a, b) {
    var dx = $this.ik_1[b] - $this.ik_1[a] | 0;
    var dz = $this.jk_1[b] - $this.jk_1[a] | 0;
    var l = imul(dx, dx) + imul(dz, dz) | 0;
    var u = imul($this.ik_1[p] - $this.ik_1[a] | 0, dx) + imul($this.jk_1[p] - $this.jk_1[a] | 0, dz) | 0;
    if (u <= 0)
      return sq($this, $this.ik_1[p] - $this.ik_1[a] | 0, $this.jk_1[p] - $this.jk_1[a] | 0) < 30;
    if (u >= l)
      return sq($this, $this.ik_1[p] - $this.ik_1[b] | 0, $this.jk_1[p] - $this.jk_1[b] | 0) < 30;
    var s = side($this, a, b, p);
    return s * s < 30 * l;
  }
  function sq($this, a, b) {
    return imul(a, a) + imul(b, b) | 0;
  }
  function Companion_25() {
    this.e1f_1 = 16;
    this.f1f_1 = 30;
  }
  var Companion_instance_25;
  function Companion_getInstance_25() {
    return Companion_instance_25;
  }
  function Holes(x, z) {
    this.ik_1 = x;
    this.jk_1 = z;
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(2);
    while (tmp_0 < 2) {
      var tmp_2 = tmp_0;
      var tmp_3 = 0;
      var tmp_4 = this.ik_1.length;
      var tmp_5 = new Float64Array(tmp_4);
      while (tmp_3 < tmp_4) {
        var tmp_6 = tmp_3;
        var h = (((imul(tmp_6, 7919) + imul(this.ik_1[tmp_6], 2459) | 0) + imul(this.jk_1[tmp_6], 4561) | 0) + imul(tmp_2, 1511) | 0) + 97 | 0;
        h = h ^ h >> 7;
        h = (imul(h, 1103) + 12345 | 0) & 1048575;
        tmp_5[tmp_6] = (tmp_2 === 0 ? this.ik_1[tmp_6] : this.jk_1[tmp_6]) * 1024.0 + (h >> 5 & 511) - 256;
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_1[tmp_2] = tmp_5;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.kk_1 = tmp_1;
    this.lk_1 = imul(this.nk(), this.nk() - 1 | 0) / 2 | 0;
    this.mk_1 = new Int8Array(imul(this.lk_1, this.lk_1));
  }
  protoOf(Holes).nk = function () {
    return this.ik_1.length;
  };
  protoOf(Holes).e1e = function (i) {
    return this.kk_1[0][i] / 1024;
  };
  protoOf(Holes).f1e = function (i) {
    return this.kk_1[1][i] / 1024;
  };
  protoOf(Holes).b1e = function (a, b, p) {
    var fx = this.kk_1[0];
    var fz = this.kk_1[1];
    return (fx[b] - fx[a]) * (fz[p] - fz[a]) - (fz[b] - fz[a]) * (fx[p] - fx[a]) > 0 ? 1 : -1;
  };
  protoOf(Holes).m1b = function (a, b) {
    // Inline function 'kotlin.math.max' call
    var hi = Math.max(a, b);
    var tmp = imul(hi, hi - 1 | 0) / 2 | 0;
    // Inline function 'kotlin.math.min' call
    return tmp + Math.min(a, b) | 0;
  };
  protoOf(Holes).q1e = function (a, b, c, d) {
    return look_0(this, a, b, c, d) > 3;
  };
  protoOf(Holes).r1e = function (a, b, c, d) {
    var v = ((look_0(this, a, b, c, d) - 1 | 0) % 3 | 0) - 1 | 0;
    return a > b === c > d ? v : -v | 0;
  };
  protoOf(Holes).l1e = function (a, b) {
    return sq(this, this.ik_1[a] - this.ik_1[b] | 0, this.jk_1[a] - this.jk_1[b] | 0);
  };
  function Rule_UNTIE_getInstance() {
    static_init_8();
    return Rule_UNTIE_instance;
  }
  function Rule_SWAP_getInstance() {
    static_init_8();
    return Rule_SWAP_instance;
  }
  function Rule_NET_getInstance() {
    static_init_8();
    return Rule_NET_instance;
  }
  function spares($this, x, z) {
    var w = max_0(x);
    var h = max_0(z);
    var ox = ArrayList_init_$Create$();
    var oz = ArrayList_init_$Create$();
    var c = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = x.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _iterator__ex2g4s = listOf_0([to(16, 0), to(-16, 0), to(0, 16), to(0, -16)]).f();
        while (_iterator__ex2g4s.g()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.h();
          var dx = _destruct__k2r9zo.v8();
          var dz = _destruct__k2r9zo.w8();
          var a = x[i] + dx | 0;
          var b = z[i] + dz | 0;
          if (a >= 0 && b >= 0 && a <= w && b <= (h + 16 | 0)) {
            // Inline function 'kotlin.intArrayOf' call
            var tmp$ret$0 = new Int32Array([a, b, b > h ? 1 : 0]);
            c.n(tmp$ret$0);
          }
        }
      }
       while (inductionVariable <= last);
    var tmp = Packs$Shelf$spares$lambda;
    var tmp_0 = Packs$Shelf$spares$lambda_0;
    var tmp_1 = Packs$Shelf$spares$lambda_1(w);
    sortWith_0(c, compareBy([tmp, tmp_0, tmp_1, Packs$Shelf$spares$lambda_2]));
    var _iterator__ex2g4s_0 = c.f();
    $l$loop: while (_iterator__ex2g4s_0.g()) {
      var p = _iterator__ex2g4s_0.h();
      if (ox.i() === 2)
        break $l$loop;
      var tmp_2;
      var tmp0 = get_indices(x);
      var tmp$ret$1;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_3;
        if (isInterface(tmp0, Collection)) {
          tmp_3 = tmp0.q();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$1 = true;
          break $l$block_0;
        }
        var inductionVariable_0 = tmp0.t_1;
        var last_0 = tmp0.u_1;
        if (inductionVariable_0 <= last_0)
          do {
            var element = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it = element;
            if (!(sq_0($this, x[it] - p[0] | 0, z[it] - p[1] | 0) >= 225)) {
              tmp$ret$1 = false;
              break $l$block_0;
            }
          }
           while (!(element === last_0));
        tmp$ret$1 = true;
      }
      if (tmp$ret$1) {
        var tmp0_0 = get_indices_2(ox);
        var tmp$ret$3;
        $l$block_2: {
          // Inline function 'kotlin.collections.all' call
          var tmp_4;
          if (isInterface(tmp0_0, Collection)) {
            tmp_4 = tmp0_0.q();
          } else {
            tmp_4 = false;
          }
          if (tmp_4) {
            tmp$ret$3 = true;
            break $l$block_2;
          }
          var inductionVariable_1 = tmp0_0.t_1;
          var last_1 = tmp0_0.u_1;
          if (inductionVariable_1 <= last_1)
            do {
              var element_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var it_0 = element_0;
              if (!(sq_0($this, ox.p(it_0) - p[0] | 0, oz.p(it_0) - p[1] | 0) >= 256)) {
                tmp$ret$3 = false;
                break $l$block_2;
              }
            }
             while (!(element_0 === last_1));
          tmp$ret$3 = true;
        }
        tmp_2 = tmp$ret$3;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        ox.n(p[0]);
        oz.n(p[1]);
      }
    }
    return to(toIntArray(ox), toIntArray(oz));
  }
  function sq_0($this, a, b) {
    return imul(a, a) + imul(b, b) | 0;
  }
  function Packs$Shelf$spares$lambda(it) {
    return it[2];
  }
  function Packs$Shelf$spares$lambda_0(it) {
    return -it[1] | 0;
  }
  function Packs$Shelf$spares$lambda_1($w) {
    return function (it) {
      return abs_0(imul(2, it[0]) - $w | 0);
    };
  }
  function Packs$Shelf$spares$lambda_2(it) {
    return it[0];
  }
  function Shelf(d) {
    this.ij_1 = d;
    var r = new ByteReader(this.ij_1);
    var n = r.i1a();
    this.jj_1 = new Int32Array(n);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var s = r.i1a();
        this.jj_1[i] = r.f1a_1;
        r.f1a_1 = r.f1a_1 + s | 0;
      }
       while (inductionVariable < n);
  }
  protoOf(Shelf).i = function () {
    return this.jj_1.length;
  };
  protoOf(Shelf).fn = function (i) {
    return this.ij_1[this.jj_1[i] + 1 | 0];
  };
  protoOf(Shelf).kj = function (i) {
    var r = new ByteReader(this.ij_1, this.jj_1[i]);
    var rule = get_entries_0().p(r.g1a());
    var hard = r.g1a();
    var par = r.g1a();
    var clock = imul(r.g1a(), 5);
    var n = r.g1a();
    var x = new Int32Array(n);
    var z = new Int32Array(n);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        x[j] = r.g1a();
        z[j] = r.g1a();
      }
       while (inductionVariable < n);
    var tmp = 0;
    var tmp_0 = new Int32Array(n);
    while (tmp < n) {
      tmp_0[tmp] = r.g1a();
      tmp = tmp + 1 | 0;
    }
    var lock = tmp_0;
    var m = r.g1a();
    var start = new Int32Array(m);
    var fixed = booleanArray(m);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < m)
      do {
        var j_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        start[j_0] = r.g1a();
        fixed[j_0] = r.g1a() === 1;
      }
       while (inductionVariable_0 < m);
    var tmp_1;
    if (rule.equals(Rule_NET_getInstance())) {
      var tmp_2 = 0;
      var tmp_3 = new Int32Array(m);
      while (tmp_2 < m) {
        tmp_3[tmp_2] = r.g1a();
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_1 = tmp_3;
    } else {
      tmp_1 = null;
    }
    var goal = tmp_1;
    var e = r.g1a();
    var a = new Int32Array(e);
    var b = new Int32Array(e);
    var c = new Int32Array(e);
    var ice = new Int32Array(e);
    var reach = new Int32Array(e);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < e)
      do {
        var j_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        a[j_1] = r.g1a();
        b[j_1] = r.g1a();
        c[j_1] = r.g1a();
        ice[j_1] = r.g1a();
        reach[j_1] = r.i1a();
      }
       while (inductionVariable_1 < e);
    var tmp_4;
    if (rule.equals(Rule_NET_getInstance())) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(imul(e, e - 1 | 0) / 2 | 0);
      var nestedLast = this_0.length - 1 | 0;
      var inductionVariable_2 = 0;
      var last = getProgressionLastElement(0, nestedLast, 2);
      if (inductionVariable_2 <= last)
        do {
          var j_2 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 2 | 0;
          var v = r.g1a();
          this_0[j_2] = (v / 16 | 0) - 8 | 0;
          if ((j_2 + 1 | 0) < this_0.length) {
            this_0[j_2 + 1 | 0] = (v % 16 | 0) - 8 | 0;
          }
        }
         while (!(j_2 === last));
      tmp_4 = this_0;
    }
    var twist = tmp_4;
    if (rule.equals(Rule_UNTIE_getInstance())) {
      var _destruct__k2r9zo = spares(this, x, z);
      var sx = _destruct__k2r9zo.v8();
      var sz = _destruct__k2r9zo.w8();
      var tmp_5 = i + 1 | 0;
      // Inline function 'kotlin.collections.plus' call
      var tmp_6 = primitiveArrayConcat([x, sx]);
      // Inline function 'kotlin.collections.plus' call
      var tmp$ret$5 = primitiveArrayConcat([z, sz]);
      var tmp_7 = new Holes(tmp_6, tmp$ret$5);
      var tmp_8 = 0;
      var tmp_9 = sx.length;
      var tmp_10 = new Int32Array(tmp_9);
      while (tmp_8 < tmp_9) {
        tmp_10[tmp_8] = 255;
        tmp_8 = tmp_8 + 1 | 0;
      }
      // Inline function 'kotlin.collections.plus' call
      var tmp$ret$7 = primitiveArrayConcat([lock, tmp_10]);
      return new Knot(tmp_5, rule, tmp_7, start, a, b, c, hard, par, fixed, ice, tmp$ret$7, reach, null, twist, clock);
    }
    return new Knot(i + 1 | 0, rule, new Holes(x, z), start, a, b, c, hard, par, fixed, ice, lock, reach, goal, twist, clock);
  };
  protoOf(Shelf).ok = function (i) {
    var r = new ByteReader(this.ij_1, this.jj_1[i]);
    r.f1a_1 = r.f1a_1 + 1 | 0;
    var hard = r.g1a();
    var docks = r.g1a();
    var hooks = r.g1a();
    var tmp = 0;
    var tmp_0 = r.g1a();
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = r.g1a();
      tmp = tmp + 1 | 0;
    }
    var boats = tmp_1;
    var n = r.g1a();
    var paths = ArrayList_init_$Create$();
    var color = new Int32Array(n);
    var ice = new Int32Array(n);
    var hid = booleanArray(n);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        color[j] = r.g1a();
        ice[j] = r.g1a();
        hid[j] = r.g1a() === 1;
        var tmp_2 = 0;
        var tmp_3 = r.g1a();
        var tmp_4 = new Int32Array(tmp_3);
        while (tmp_2 < tmp_3) {
          tmp_4[tmp_2] = r.g1a();
          tmp_2 = tmp_2 + 1 | 0;
        }
        paths.n(tmp_4);
      }
       while (inductionVariable < n);
    return new Pile(i + 1 | 0, paths, color, boats, docks, hooks, hard, ice, hid);
  };
  function Above() {
  }
  function held($this, l) {
    return l.s11_1 && !l.r14();
  }
  function find($this) {
    $this.m17_1 = 0;
    $this.o17_1 = 0;
    var far = $this.h17_1 + 0.12;
    var inductionVariable = 0;
    var last = $this.e17_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop_0: do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var l = $this.e17_1.p(r);
        if (!held($this, l))
          continue $l$loop_0;
        var x0 = 1.0E9;
        var x1 = -1.0E9;
        var z0 = 1.0E9;
        var z1 = -1.0E9;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 5)
          do {
            var c = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var u0 = 1.0E9;
            var u1 = -1.0E9;
            var v0 = 1.0E9;
            var v1 = -1.0E9;
            var inductionVariable_1 = imul(c, 7);
            var last_0 = imul(c + 1 | 0, 7);
            if (inductionVariable_1 <= last_0)
              do {
                var o = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var x = l.h11_1[o];
                var z = l.j11_1[o];
                if (x < u0)
                  u0 = x;
                if (x > u1)
                  u1 = x;
                if (z < v0)
                  v0 = z;
                if (z > v1)
                  v1 = z;
              }
               while (!(o === last_0));
            var e = imul(4, imul(r, 5) + c | 0);
            $this.j17_1[e] = u0;
            $this.j17_1[e + 1 | 0] = u1;
            $this.j17_1[e + 2 | 0] = v0;
            $this.j17_1[e + 3 | 0] = v1;
            if (u0 < x0)
              x0 = u0;
            if (u1 > x1)
              x1 = u1;
            if (v0 < z0)
              z0 = v0;
            if (v1 > z1)
              z1 = v1;
          }
           while (inductionVariable_0 < 5);
        var e_0 = imul(4, r);
        $this.k17_1[e_0] = x0;
        $this.k17_1[e_0 + 1 | 0] = x1;
        $this.k17_1[e_0 + 2 | 0] = z0;
        $this.k17_1[e_0 + 3 | 0] = z1;
        if (l.g12_1)
          continue $l$loop_0;
        var inductionVariable_2 = 0;
        var last_1 = $this.s17_1;
        if (inductionVariable_2 < last_1)
          $l$loop_1: do {
            var p = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var x_0 = $this.p17_1[p];
            var z_0 = $this.q17_1[p];
            if ($this.r17_1[p] === l.q11_1 || $this.r17_1[p] === l.r11_1 || x_0 < x0 - 0.4 - 0.2 || x_0 > x1 + 0.4 + 0.2 || z_0 < z0 - 0.4 - 0.2 || z_0 > z1 + 0.4 + 0.2)
              continue $l$loop_1;
            var inductionVariable_3 = 1;
            var last_2 = $this.i17_1 - 1 | 0;
            if (inductionVariable_3 < last_2)
              do {
                var i = inductionVariable_3;
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                var tmp;
                // Inline function 'kotlin.math.abs' call
                var x_1 = l.h11_1[i] - x_0;
                if (Math.abs(x_1) < 0.4 + 0.2) {
                  // Inline function 'kotlin.math.abs' call
                  var x_2 = l.j11_1[i] - z_0;
                  tmp = Math.abs(x_2) < 0.4 + 0.2;
                } else {
                  tmp = false;
                }
                if (tmp) {
                  if (($this.o17_1 + 3 | 0) > $this.n17_1.length)
                    $this.n17_1 = copyOf($this.n17_1, imul($this.n17_1.length, 2));
                  var tmp_0 = $this.n17_1;
                  var _unary__edvuaz = $this.o17_1;
                  $this.o17_1 = _unary__edvuaz + 1 | 0;
                  tmp_0[_unary__edvuaz] = r;
                  var tmp_1 = $this.n17_1;
                  var _unary__edvuaz_0 = $this.o17_1;
                  $this.o17_1 = _unary__edvuaz_0 + 1 | 0;
                  tmp_1[_unary__edvuaz_0] = i;
                  var tmp_2 = $this.n17_1;
                  var _unary__edvuaz_1 = $this.o17_1;
                  $this.o17_1 = _unary__edvuaz_1 + 1 | 0;
                  tmp_2[_unary__edvuaz_1] = p;
                }
              }
               while (inductionVariable_3 < last_2);
          }
           while (inductionVariable_2 < last_1);
      }
       while (inductionVariable <= last);
    var inductionVariable_4 = 0;
    var last_3 = $this.e17_1.i() - 1 | 0;
    if (inductionVariable_4 <= last_3)
      $l$loop_2: do {
        var r_0 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var p_0 = $this.e17_1.p(r_0);
        if (!held($this, p_0))
          continue $l$loop_2;
        var inductionVariable_5 = 0;
        if (inductionVariable_5 < r_0)
          $l$loop_3: do {
            var s = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            var q = $this.e17_1.p(s);
            if (!held($this, q) || (p_0.g12_1 && q.g12_1) || apart_0($this, $this.k17_1, imul(4, r_0), $this.k17_1, imul(4, s), far))
              continue $l$loop_3;
            var shared = p_0.q11_1 >= 0 && (p_0.q11_1 === q.q11_1 || p_0.q11_1 === q.r11_1 || p_0.r11_1 === q.q11_1 || p_0.r11_1 === q.r11_1);
            var inductionVariable_6 = 0;
            if (inductionVariable_6 < 5)
              $l$loop_4: do {
                var c_0 = inductionVariable_6;
                inductionVariable_6 = inductionVariable_6 + 1 | 0;
                if (apart_0($this, $this.j17_1, imul(4, imul(r_0, 5) + c_0 | 0), $this.k17_1, imul(4, s), far))
                  continue $l$loop_4;
                var inductionVariable_7 = 0;
                if (inductionVariable_7 < 5)
                  $l$loop_5: do {
                    var d = inductionVariable_7;
                    inductionVariable_7 = inductionVariable_7 + 1 | 0;
                    if (apart_0($this, $this.j17_1, imul(4, imul(r_0, 5) + c_0 | 0), $this.j17_1, imul(4, imul(s, 5) + d | 0), far))
                      continue $l$loop_5;
                    var inductionVariable_8 = imul(c_0, 7);
                    var last_4 = imul(c_0 + 1 | 0, 7);
                    if (inductionVariable_8 < last_4)
                      do {
                        var i_0 = inductionVariable_8;
                        inductionVariable_8 = inductionVariable_8 + 1 | 0;
                        var ax = p_0.h11_1[i_0];
                        var az = p_0.j11_1[i_0];
                        var bx = p_0.h11_1[i_0 + 1 | 0];
                        var bz = p_0.j11_1[i_0 + 1 | 0];
                        // Inline function 'kotlin.math.min' call
                        var x0_0 = Math.min(ax, bx) - far;
                        // Inline function 'kotlin.math.max' call
                        var x1_0 = Math.max(ax, bx) + far;
                        // Inline function 'kotlin.math.min' call
                        var z0_0 = Math.min(az, bz) - far;
                        // Inline function 'kotlin.math.max' call
                        var z1_0 = Math.max(az, bz) + far;
                        var inductionVariable_9 = imul(d, 7);
                        var last_5 = imul(d + 1 | 0, 7);
                        if (inductionVariable_9 < last_5)
                          $l$loop_8: do {
                            var j = inductionVariable_9;
                            inductionVariable_9 = inductionVariable_9 + 1 | 0;
                            var cx = q.h11_1[j];
                            var dx = q.h11_1[j + 1 | 0];
                            if (cx < x0_0 && dx < x0_0 || (cx > x1_0 && dx > x1_0))
                              continue $l$loop_8;
                            var cz = q.j11_1[j];
                            var dz = q.j11_1[j + 1 | 0];
                            if (cz < z0_0 && dz < z0_0 || (cz > z1_0 && dz > z1_0))
                              continue $l$loop_8;
                            if (shared && common($this, p_0, i_0, q, j))
                              continue $l$loop_8;
                            if (($this.m17_1 + 5 | 0) > $this.l17_1.length)
                              $this.l17_1 = copyOf($this.l17_1, imul($this.l17_1.length, 2));
                            if ($this.g17_1.k19(r_0, i_0, s, j) > 0) {
                              var tmp_3 = $this.l17_1;
                              var _unary__edvuaz_2 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_2 + 1 | 0;
                              tmp_3[_unary__edvuaz_2] = r_0;
                              var tmp_4 = $this.l17_1;
                              var _unary__edvuaz_3 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_3 + 1 | 0;
                              tmp_4[_unary__edvuaz_3] = i_0;
                              var tmp_5 = $this.l17_1;
                              var _unary__edvuaz_4 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_4 + 1 | 0;
                              tmp_5[_unary__edvuaz_4] = s;
                              var tmp_6 = $this.l17_1;
                              var _unary__edvuaz_5 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_5 + 1 | 0;
                              tmp_6[_unary__edvuaz_5] = j;
                            } else {
                              var tmp_7 = $this.l17_1;
                              var _unary__edvuaz_6 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_6 + 1 | 0;
                              tmp_7[_unary__edvuaz_6] = s;
                              var tmp_8 = $this.l17_1;
                              var _unary__edvuaz_7 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_7 + 1 | 0;
                              tmp_8[_unary__edvuaz_7] = j;
                              var tmp_9 = $this.l17_1;
                              var _unary__edvuaz_8 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_8 + 1 | 0;
                              tmp_9[_unary__edvuaz_8] = r_0;
                              var tmp_10 = $this.l17_1;
                              var _unary__edvuaz_9 = $this.m17_1;
                              $this.m17_1 = _unary__edvuaz_9 + 1 | 0;
                              tmp_10[_unary__edvuaz_9] = i_0;
                            }
                            var tmp_11 = $this.l17_1;
                            var _unary__edvuaz_10 = $this.m17_1;
                            $this.m17_1 = _unary__edvuaz_10 + 1 | 0;
                            tmp_11[_unary__edvuaz_10] = Companion_instance_24.m1b(r_0, s);
                          }
                           while (inductionVariable_9 < last_5);
                      }
                       while (inductionVariable_8 < last_4);
                  }
                   while (inductionVariable_7 < 5);
              }
               while (inductionVariable_6 < 5);
          }
           while (inductionVariable_5 < r_0);
      }
       while (inductionVariable_4 <= last_3);
  }
  function common($this, p, i, q, j) {
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      $l$loop: do {
        var e = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var o = e === 0 ? p.q11_1 : p.r11_1;
        if (!(o === q.q11_1) && !(o === q.r11_1))
          continue $l$loop;
        var k = e === 0 ? 0 : $this.i17_1 - 1 | 0;
        if (hypot_0(p.h11_1[i] - p.h11_1[k], p.j11_1[i] - p.j11_1[k]) < 0.75 || hypot_0(q.h11_1[j] - p.h11_1[k], q.j11_1[j] - p.j11_1[k]) < 0.75)
          return true;
      }
       while (inductionVariable <= 1);
    return false;
  }
  function apart_0($this, a, i, b, j, far) {
    return a[i + 1 | 0] + far < b[j] || a[i] - far > b[j + 1 | 0] || a[i + 3 | 0] + far < b[j + 2 | 0] || a[i + 2 | 0] - far > b[j + 3 | 0];
  }
  function touch($this, round) {
    var m = $this.m17_1 / 5 | 0;
    var inductionVariable = 0;
    if (inductionVariable < m)
      $l$loop_5: do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = imul(5, (round % 2 | 0) === 0 ? o : (m - 1 | 0) - o | 0);
        if ($this.x17_1[$this.l17_1[c + 4 | 0]])
          continue $l$loop_5;
        var p = $this.e17_1.p($this.l17_1[c]);
        var i = $this.l17_1[c + 1 | 0];
        var q = $this.e17_1.p($this.l17_1[c + 2 | 0]);
        var j = $this.l17_1[c + 3 | 0];
        var tmp0 = p.i11_1[i];
        // Inline function 'kotlin.math.min' call
        var b = p.i11_1[i + 1 | 0];
        var tmp = Math.min(tmp0, b);
        var tmp0_0 = q.i11_1[j];
        // Inline function 'kotlin.math.max' call
        var b_0 = q.i11_1[j + 1 | 0];
        if (tmp - Math.max(tmp0_0, b_0) >= $this.h17_1)
          continue $l$loop_5;
        var ax = p.h11_1[i];
        var az = p.j11_1[i];
        var ux = p.h11_1[i + 1 | 0] - ax;
        var uz = p.j11_1[i + 1 | 0] - az;
        var cx = q.h11_1[j];
        var cz = q.j11_1[j];
        var vx = q.h11_1[j + 1 | 0] - cx;
        var vz = q.j11_1[j + 1 | 0] - cz;
        var wx = cx - ax;
        var wz = cz - az;
        var e = ux * vz - uz * vx;
        var f = -1.0;
        var g = -1.0;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(e) > 1.0E-7) {
          f = (wx * vz - wz * vx) / e;
          g = (wx * uz - wz * ux) / e;
        }
        var nx = 0.0;
        var ny = 1.0;
        var nz = 0.0;
        var need;
        if ((0.0 <= f ? f <= 1.0 : false) && (0.0 <= g ? g <= 1.0 : false)) {
          need = $this.h17_1 - (mix(p.i11_1[i], p.i11_1[i + 1 | 0], f) - mix(q.i11_1[j], q.i11_1[j + 1 | 0], g));
          if (need <= 0.0)
            continue $l$loop_5;
        } else {
          var uu = ux * ux + uz * uz + 1.0E-9;
          var vv = vx * vx + vz * vz + 1.0E-9;
          var best = 1.0E9;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 <= 3)
            do {
              var k = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var s;
              var t;
              switch (k) {
                case 0:
                  t = 0.0;
                  s = coerceIn_0((wx * ux + wz * uz) / uu, 0.0, 1.0);
                  break;
                case 1:
                  t = 1.0;
                  s = coerceIn_0(((wx + vx) * ux + (wz + vz) * uz) / uu, 0.0, 1.0);
                  break;
                case 2:
                  s = 0.0;
                  t = coerceIn_0((-wx * vx - wz * vz) / vv, 0.0, 1.0);
                  break;
                default:
                  s = 1.0;
                  t = coerceIn_0(((ux - wx) * vx + (uz - wz) * vz) / vv, 0.0, 1.0);
                  break;
              }
              var x = ux * s - wx - vx * t;
              var z = uz * s - wz - vz * t;
              var d = x * x + z * z;
              if (d < best) {
                best = d;
                f = s;
                g = t;
                nx = x;
                nz = z;
              }
            }
             while (inductionVariable_0 <= 3);
          if (best >= $this.h17_1 * $this.h17_1)
            continue $l$loop_5;
          var up = mix(p.i11_1[i], p.i11_1[i + 1 | 0], f) - mix(q.i11_1[j], q.i11_1[j + 1 | 0], g);
          if ((mix(p.n11_1[i], p.n11_1[i + 1 | 0], f) - mix(q.n11_1[j], q.n11_1[j + 1 | 0], g)) * nx + (mix(p.p11_1[i], p.p11_1[i + 1 | 0], f) - mix(q.p11_1[j], q.p11_1[j + 1 | 0], g)) * nz < 0.0) {
            // Inline function 'kotlin.math.sqrt' call
            var x_0 = $this.h17_1 * $this.h17_1 - best;
            need = Math.sqrt(x_0) - up;
            if (need <= 0.0)
              continue $l$loop_5;
            nx = 0.0;
            ny = 1.0;
            nz = 0.0;
          } else {
            // Inline function 'kotlin.math.max' call
            ny = Math.max(0.0, up);
            // Inline function 'kotlin.math.sqrt' call
            var x_1 = best + ny * ny;
            var d_0 = Math.sqrt(x_1);
            if (d_0 >= $this.h17_1)
              continue $l$loop_5;
            need = $this.h17_1 - d_0;
            if (d_0 < 1.0E-4) {
              nx = 0.0;
              ny = 1.0;
              nz = 0.0;
            } else {
              nx = nx / d_0;
              ny = ny / d_0;
              nz = nz / d_0;
            }
          }
        }
        if (p.g12_1 && need > p.h1f()) {
          p.g1f();
        }
        if (q.g12_1 && need > q.h1f()) {
          q.g1f();
        }
        var tmp_0;
        if (ny > 0.6) {
          var tmp0_1 = q.i11_1[j];
          // Inline function 'kotlin.math.min' call
          var b_1 = q.i11_1[j + 1 | 0];
          tmp_0 = Math.min(tmp0_1, b_1) < 0.635 + 0.004;
        } else {
          tmp_0 = false;
        }
        var low = tmp_0;
        var a = i === 0 && p.q11_1 >= 0 || p.g12_1 ? 0.0 : 1 - f;
        var b_2 = i === ($this.i17_1 - 2 | 0) && p.r11_1 >= 0 || p.g12_1 ? 0.0 : f;
        var d_1 = j === 0 && q.q11_1 >= 0 || q.g12_1 || low ? 0.0 : 1 - g;
        var k_0 = j === ($this.i17_1 - 2 | 0) && q.r11_1 >= 0 || q.g12_1 || low ? 0.0 : g;
        var all = a * a + b_2 * b_2 + d_1 * d_1 + k_0 * k_0;
        if (all < 0.02)
          continue $l$loop_5;
        // Inline function 'kotlin.math.min' call
        var a_0 = need;
        var s_0 = Math.min(a_0, 0.09) / all;
        var x_2 = nx * s_0;
        var y = ny * s_0;
        var z_0 = nz * s_0;
        var _array__4zh2yp = p.h11_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + a * x_2;
        var _array__4zh2yp_0 = p.i11_1;
        _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + a * y;
        var _array__4zh2yp_1 = p.j11_1;
        _array__4zh2yp_1[i] = _array__4zh2yp_1[i] + a * z_0;
        var _array__4zh2yp_2 = p.h11_1;
        var _index_0__fvwizt = i + 1 | 0;
        _array__4zh2yp_2[_index_0__fvwizt] = _array__4zh2yp_2[_index_0__fvwizt] + b_2 * x_2;
        var _array__4zh2yp_3 = p.i11_1;
        var _index_0__fvwizt_0 = i + 1 | 0;
        _array__4zh2yp_3[_index_0__fvwizt_0] = _array__4zh2yp_3[_index_0__fvwizt_0] + b_2 * y;
        var _array__4zh2yp_4 = p.j11_1;
        var _index_0__fvwizt_1 = i + 1 | 0;
        _array__4zh2yp_4[_index_0__fvwizt_1] = _array__4zh2yp_4[_index_0__fvwizt_1] + b_2 * z_0;
        var _array__4zh2yp_5 = q.h11_1;
        _array__4zh2yp_5[j] = _array__4zh2yp_5[j] - d_1 * x_2;
        var _array__4zh2yp_6 = q.i11_1;
        _array__4zh2yp_6[j] = _array__4zh2yp_6[j] - d_1 * y;
        var _array__4zh2yp_7 = q.j11_1;
        _array__4zh2yp_7[j] = _array__4zh2yp_7[j] - d_1 * z_0;
        var _array__4zh2yp_8 = q.h11_1;
        var _index_0__fvwizt_2 = j + 1 | 0;
        _array__4zh2yp_8[_index_0__fvwizt_2] = _array__4zh2yp_8[_index_0__fvwizt_2] - k_0 * x_2;
        var _array__4zh2yp_9 = q.i11_1;
        var _index_0__fvwizt_3 = j + 1 | 0;
        _array__4zh2yp_9[_index_0__fvwizt_3] = _array__4zh2yp_9[_index_0__fvwizt_3] - k_0 * y;
        var _array__4zh2yp_10 = q.j11_1;
        var _index_0__fvwizt_4 = j + 1 | 0;
        _array__4zh2yp_10[_index_0__fvwizt_4] = _array__4zh2yp_10[_index_0__fvwizt_4] - k_0 * z_0;
      }
       while (inductionVariable < m);
  }
  function mend($this, dt) {
    fill($this.v17_1, 0);
    var c = 0;
    $l$loop_0: while (c < $this.m17_1) {
      var p = $this.e17_1.p($this.l17_1[c]);
      var i = $this.l17_1[c + 1 | 0];
      var q = $this.e17_1.p($this.l17_1[c + 2 | 0]);
      var j = $this.l17_1[c + 3 | 0];
      var k = $this.l17_1[c + 4 | 0];
      c = c + 5 | 0;
      var ux = p.h11_1[i + 1 | 0] - p.h11_1[i];
      var uz = p.j11_1[i + 1 | 0] - p.j11_1[i];
      var vx = q.h11_1[j + 1 | 0] - q.h11_1[j];
      var vz = q.j11_1[j + 1 | 0] - q.j11_1[j];
      var e = ux * vz - uz * vx;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(e) < 1.0E-7)
        continue $l$loop_0;
      var wx = q.h11_1[j] - p.h11_1[i];
      var wz = q.j11_1[j] - p.j11_1[i];
      var f = (wx * vz - wz * vx) / e;
      var g = (wx * uz - wz * ux) / e;
      if (f < 0.0 || f >= 1.0 || g < 0.0 || g >= 1.0)
        continue $l$loop_0;
      var up = mix(p.i11_1[i], p.i11_1[i + 1 | 0], f) - mix(q.i11_1[j], q.i11_1[j + 1 | 0], g);
      var _array__4zh2yp = $this.v17_1;
      _array__4zh2yp[k] = _array__4zh2yp[k] + (e > 0.0 === up > 0.0 ? 1 : -1) | 0;
    }
    var inductionVariable = 0;
    var last = $this.e17_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop_1: do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p_0 = $this.e17_1.p(r);
        if (!held($this, p_0))
          continue $l$loop_1;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < r)
          $l$loop_2: do {
            var s = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var q_0 = $this.e17_1.p(s);
            if (!held($this, q_0) || (p_0.g12_1 && q_0.g12_1))
              continue $l$loop_2;
            var k_0 = Companion_instance_24.m1b(r, s);
            var bad = !($this.v17_1[k_0] === ensureNotNull($this.f17_1)(r, s));
            if ($this.x17_1[k_0]) {
              var _array__4zh2yp_0 = $this.w17_1;
              _array__4zh2yp_0[k_0] = _array__4zh2yp_0[k_0] + dt;
              if (!bad && near_0($this, p_0) && near_0($this, q_0) || $this.w17_1[k_0] > 1.5) {
                $this.x17_1[k_0] = false;
                $this.w17_1[k_0] = 0.0;
              } else {
                p_0.g1f();
                q_0.g1f();
              }
            } else if (bad && $this.y17_1[k_0] < 4) {
              var _array__4zh2yp_1 = $this.w17_1;
              _array__4zh2yp_1[k_0] = _array__4zh2yp_1[k_0] + dt;
              if ($this.w17_1[k_0] > 0.45) {
                $this.x17_1[k_0] = true;
                $this.w17_1[k_0] = 0.0;
                var _array__4zh2yp_2 = $this.y17_1;
                _array__4zh2yp_2[k_0] = _array__4zh2yp_2[k_0] + 1 | 0;
                $this.z17_1 = $this.z17_1 + 1 | 0;
              }
              p_0.g1f();
              q_0.g1f();
            } else {
              $this.w17_1[k_0] = 0.0;
            }
          }
           while (inductionVariable_0 < r);
      }
       while (inductionVariable <= last);
  }
  function near_0($this, l) {
    var inductionVariable = 0;
    var last = $this.i17_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        // Inline function 'kotlin.math.abs' call
        var x = l.h11_1[i] - l.n11_1[i];
        if (Math.abs(x) > 0.12) {
          tmp = true;
        } else {
          // Inline function 'kotlin.math.abs' call
          var x_0 = l.j11_1[i] - l.p11_1[i];
          tmp = Math.abs(x_0) > 0.12;
        }
        if (tmp)
          return false;
      }
       while (inductionVariable < last);
    return true;
  }
  function rub($this) {
    var c = 0;
    $l$loop_1: while (c < $this.o17_1) {
      var l = $this.e17_1.p($this.n17_1[c]);
      var i = $this.n17_1[c + 1 | 0];
      var p = $this.n17_1[c + 2 | 0];
      c = c + 3 | 0;
      if (l.g12_1)
        continue $l$loop_1;
      var x = l.h11_1[i] - $this.p17_1[p];
      var z = l.j11_1[i] - $this.q17_1[p];
      var d = hypot_0(x, z);
      var gx = l.n11_1[i] - $this.p17_1[p];
      var gz = l.p11_1[i] - $this.q17_1[p];
      if (x * gx + z * gz < 0.0 && away_0($this, $this.p17_1[p], $this.q17_1[p], l.h11_1[i], l.j11_1[i], l.n11_1[i], l.p11_1[i]) < 0.4 * 0.8) {
        if (d < 0.4 + 0.15 && l.i11_1[i] < 1.3399999) {
          // Inline function 'kotlin.math.min' call
          var b = l.i11_1[i] + 0.06;
          var tmp$ret$0 = Math.min(1.3399999, b);
          l.i11_1[i] = tmp$ret$0;
        }
        continue $l$loop_1;
      }
      if (l.i11_1[i] > 0.5 + 0.62 || d >= 0.4 || d < 0.02)
        continue $l$loop_1;
      var _array__4zh2yp = l.h11_1;
      _array__4zh2yp[i] = _array__4zh2yp[i] + x * (0.4 / d - 1);
      var _array__4zh2yp_0 = l.j11_1;
      _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + z * (0.4 / d - 1);
    }
  }
  function away_0($this, px, pz, ax, az, bx, bz) {
    var x = bx - ax;
    var z = bz - az;
    var f = coerceIn_0(((px - ax) * x + (pz - az) * z) / (x * x + z * z + 1.0E-9), 0.0, 1.0);
    return hypot_0(ax + x * f - px, az + z * f - pz);
  }
  function Companion_26() {
    this.i1f_1 = 5;
    this.j1f_1 = 7;
    this.k1f_1 = 3;
    this.l1f_1 = 0.4;
    this.m1f_1 = 1.3399999;
  }
  var Companion_instance_26;
  function Companion_getInstance_26() {
    return Companion_instance_26;
  }
  function Strands(ropes, radius, turns, above) {
    turns = turns === VOID ? null : turns;
    this.e17_1 = ropes;
    this.f17_1 = turns;
    this.g17_1 = above;
    this.h17_1 = 2 * radius * 0.955;
    this.i17_1 = 36;
    this.j17_1 = new Float32Array(imul(20, this.e17_1.i()));
    this.k17_1 = new Float32Array(imul(4, this.e17_1.i()));
    this.l17_1 = new Int32Array(4096);
    this.m17_1 = 0;
    this.n17_1 = new Int32Array(512);
    this.o17_1 = 0;
    this.p17_1 = new Float32Array(128);
    this.q17_1 = new Float32Array(128);
    this.r17_1 = new Int32Array(128);
    this.s17_1 = 0;
    this.t17_1 = true;
    this.u17_1 = imul(this.e17_1.i(), this.e17_1.i() - 1 | 0) / 2 | 0;
    this.v17_1 = new Int32Array(this.u17_1);
    this.w17_1 = new Float32Array(this.u17_1);
    this.x17_1 = booleanArray(this.u17_1);
    this.y17_1 = new Int32Array(this.u17_1);
    this.z17_1 = 0;
  }
  protoOf(Strands).n1f = function () {
    var tmp0 = this.e17_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.q();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.s11_1 && !element.r14() && !element.g12_1) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(Strands).q19 = function (dt) {
    var any = false;
    var _iterator__ex2g4s = this.e17_1.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var l = _iterator__ex2g4s.h();
      if (held(this, l) && !l.g12_1) {
        any = true;
        break $l$loop;
      }
    }
    if (!any)
      return Unit_instance;
    find(this);
    var steps = coerceIn(numberToInt(dt * 120.0 + 0.4), 1, 6);
    var h = dt / steps;
    var _iterator__ex2g4s_0 = this.e17_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var l_0 = _iterator__ex2g4s_0.h();
      if (held(this, l_0) && !l_0.g12_1) {
        l_0.o1f();
      }
    }
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < steps)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _iterator__ex2g4s_1 = this.e17_1.f();
        while (_iterator__ex2g4s_1.g()) {
          var l_1 = _iterator__ex2g4s_1.h();
          if (held(this, l_1) && !l_1.g12_1) {
            l_1.p1f(h);
          }
        }
        rub(this);
        // Inline function 'kotlin.repeat' call
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 3)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var _iterator__ex2g4s_2 = this.e17_1.f();
            while (_iterator__ex2g4s_2.g()) {
              var l_2 = _iterator__ex2g4s_2.h();
              if (held(this, l_2) && !l_2.g12_1) {
                l_2.q1f((index_0 % 2 | 0) === 1);
              }
            }
            touch(this, index_0);
          }
           while (inductionVariable_0 < 3);
        var _iterator__ex2g4s_3 = this.e17_1.f();
        while (_iterator__ex2g4s_3.g()) {
          var l_3 = _iterator__ex2g4s_3.h();
          if (held(this, l_3) && !l_3.g12_1) {
            l_3.r1f(h);
          }
        }
      }
       while (inductionVariable < steps);
    if (!(this.f17_1 == null)) {
      if (this.t17_1) {
        mend(this, dt);
      } else {
        fill_0(this.w17_1, 0.0);
        fill_2(this.x17_1, false);
        fill(this.y17_1, 0);
      }
    }
    var _iterator__ex2g4s_4 = this.e17_1.f();
    while (_iterator__ex2g4s_4.g()) {
      var l_4 = _iterator__ex2g4s_4.h();
      if (held(this, l_4) && !l_4.g12_1) {
        l_4.s1f(dt);
      }
    }
  };
  protoOf(Strands).t1f = function (most) {
    var i = 0;
    $l$loop: while (true) {
      var tmp;
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (_unary__edvuaz < most) {
        tmp = !this.n1f();
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      this.q19(1 / 60.0);
    }
  };
  protoOf(Strands).l19 = function (most, $super) {
    most = most === VOID ? 90 : most;
    var tmp;
    if ($super === VOID) {
      this.t1f(most);
      tmp = Unit_instance;
    } else {
      tmp = $super.t1f.call(this, most);
    }
    return tmp;
  };
  function Studio$_init_$lambda_px7t2t(it) {
    return Unit_instance;
  }
  function Studio(ropes, pegs, boats, coils, things, base, paint, move) {
    ropes = ropes === VOID ? emptyList() : ropes;
    pegs = pegs === VOID ? emptyList() : pegs;
    boats = boats === VOID ? emptyList() : boats;
    coils = coils === VOID ? emptyList() : coils;
    things = things === VOID ? emptyList() : things;
    base = base === VOID ? null : base;
    paint = paint === VOID ? 16777215 : paint;
    var tmp;
    if (move === VOID) {
      tmp = Studio$_init_$lambda_px7t2t;
    } else {
      tmp = move;
    }
    move = tmp;
    this.yy_1 = ropes;
    this.zy_1 = pegs;
    this.az_1 = boats;
    this.bz_1 = coils;
    this.cz_1 = things;
    this.dz_1 = base;
    this.ez_1 = paint;
    this.fz_1 = move;
    this.gz_1 = new Cues();
    this.hz_1 = 0.0;
  }
  protoOf(Studio).fk = function () {
    return this.yy_1;
  };
  protoOf(Studio).m13 = function () {
    return this.zy_1;
  };
  protoOf(Studio).a10 = function () {
    return this.az_1;
  };
  protoOf(Studio).v12 = function () {
    return this.bz_1;
  };
  protoOf(Studio).pl = function () {
    return this.gz_1;
  };
  protoOf(Studio).c16 = function (dt) {
    this.hz_1 = this.hz_1 + dt;
    this.fz_1(this.hz_1);
  };
  protoOf(Studio).bf = function () {
    return true;
  };
  protoOf(Studio).ze = function () {
    return false;
  };
  protoOf(Studio).af = function () {
    return false;
  };
  protoOf(Studio).qz = function () {
    var tmp0_safe_receiver = this.dz_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qz();
    var tmp;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.floatArrayOf' call
      tmp = new Float32Array([-6.0, -6.0, 6.0, 6.0]);
    } else {
      tmp = tmp1_elvis_lhs;
    }
    return tmp;
  };
  function Thing(mesh, color, x, y, z, yaw, scale, pitch, roll) {
    yaw = yaw === VOID ? 0.0 : yaw;
    scale = scale === VOID ? 1.0 : scale;
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    this.rz_1 = mesh;
    this.sz_1 = color;
    this.tz_1 = x;
    this.uz_1 = y;
    this.vz_1 = z;
    this.wz_1 = yaw;
    this.xz_1 = scale;
    this.yz_1 = pitch;
    this.zz_1 = roll;
  }
  var static_init_called_9;
  function static_init_9() {
    if (static_init_called_9)
      return Unit_instance;
    static_init_called_9 = true;
    Cue_START_instance = new Cue('START', 0);
    Cue_LIFT_instance = new Cue('LIFT', 1);
    Cue_HOVER_instance = new Cue('HOVER', 2);
    Cue_PUT_instance = new Cue('PUT', 3);
    Cue_BACK_instance = new Cue('BACK', 4);
    Cue_SWAP_instance = new Cue('SWAP', 5);
    Cue_NO_instance = new Cue('NO', 6);
    Cue_FREE_instance = new Cue('FREE', 7);
    Cue_RUN_instance = new Cue('RUN', 8);
    Cue_ABOARD_instance = new Cue('ABOARD', 9);
    Cue_FULL_instance = new Cue('FULL', 10);
    Cue_LEAVE_instance = new Cue('LEAVE', 11);
    Cue_HOOK_instance = new Cue('HOOK', 12);
    Cue_THAW_instance = new Cue('THAW', 13);
    Cue_ICE_STEP_instance = new Cue('ICE_STEP', 14);
    Cue_UNLOCK_instance = new Cue('UNLOCK', 15);
    Cue_REVEAL_instance = new Cue('REVEAL', 16);
    Cue_CUT_instance = new Cue('CUT', 17);
    Cue_UNDO_instance = new Cue('UNDO', 18);
    Cue_CROSS_instance = new Cue('CROSS', 19);
    Cue_WIN_instance = new Cue('WIN', 20);
    Cue_STUCK_instance = new Cue('STUCK', 21);
    Cue_PUFF_instance = new Cue('PUFF', 22);
    Cue_TAP_instance = new Cue('TAP', 23);
    Cue_TICK_instance = new Cue('TICK', 24);
  }
  var Cue_START_instance;
  var Cue_LIFT_instance;
  var Cue_HOVER_instance;
  var Cue_PUT_instance;
  var Cue_BACK_instance;
  var Cue_SWAP_instance;
  var Cue_NO_instance;
  var Cue_FREE_instance;
  var Cue_RUN_instance;
  var Cue_ABOARD_instance;
  var Cue_FULL_instance;
  var Cue_LEAVE_instance;
  var Cue_HOOK_instance;
  var Cue_THAW_instance;
  var Cue_ICE_STEP_instance;
  var Cue_UNLOCK_instance;
  var Cue_REVEAL_instance;
  var Cue_CUT_instance;
  var Cue_UNDO_instance;
  var Cue_CROSS_instance;
  var Cue_WIN_instance;
  var Cue_STUCK_instance;
  var Cue_PUFF_instance;
  var Cue_TAP_instance;
  var Cue_TICK_instance;
  function Cue(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function after_0($this, want, got) {
    var tmp;
    if (want * got <= 0.0) {
      tmp = 0.0;
    } else {
      // Inline function 'kotlin.math.abs' call
      var tmp_0 = Math.abs(got);
      // Inline function 'kotlin.math.abs' call
      if (tmp_0 < Math.abs(want)) {
        tmp = got;
      } else {
        tmp = want;
      }
    }
    return tmp;
  }
  function Companion_27() {
    this.u1f_1 = 36;
    this.v1f_1 = 1300.0;
    this.w1f_1 = 0.635;
  }
  var Companion_instance_27;
  function Companion_getInstance_27() {
    return Companion_instance_27;
  }
  function Rope(id, color) {
    this.f11_1 = id;
    this.g11_1 = color;
    this.h11_1 = new Float32Array(36);
    this.i11_1 = new Float32Array(36);
    this.j11_1 = new Float32Array(36);
    this.k11_1 = new Float32Array(36);
    this.l11_1 = new Float32Array(36);
    this.m11_1 = new Float32Array(36);
    this.n11_1 = new Float32Array(36);
    this.o11_1 = new Float32Array(36);
    this.p11_1 = new Float32Array(36);
    this.q11_1 = -1;
    this.r11_1 = -1;
    this.s11_1 = true;
    this.t11_1 = 0.0;
    this.u11_1 = 0.0;
    this.v11_1 = 0.0;
    this.w11_1 = 0;
    this.x11_1 = 18;
    this.y11_1 = false;
    this.z11_1 = 0.0;
    this.a12_1 = 0.0;
    this.b12_1 = 1.0;
    this.c12_1 = 1.0;
    this.d12_1 = null;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Float32Array(36);
    while (tmp_0 < 36) {
      tmp_1[tmp_0] = 1.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.e12_1 = tmp_1;
    this.f12_1 = 0.0;
    this.g12_1 = false;
    this.h12_1 = 0;
    this.i12_1 = 0;
    this.j12_1 = 0.0;
    this.k12_1 = new Float32Array(36);
    this.l12_1 = new Float32Array(36);
    this.m12_1 = new Float32Array(36);
    this.n12_1 = new Float32Array(36);
    this.o12_1 = new Float32Array(36);
    this.p12_1 = new Float32Array(36);
    this.q12_1 = new Float32Array(36);
    var tmp_2 = this;
    var tmp_3 = 0;
    var tmp_4 = new Float32Array(36);
    while (tmp_3 < 36) {
      tmp_4[tmp_3] = 1.0E9;
      tmp_3 = tmp_3 + 1 | 0;
    }
    tmp_2.r12_1 = tmp_4;
    this.s12_1 = new Float32Array(36);
    this.t12_1 = new Float32Array(36);
  }
  protoOf(Rope).r14 = function () {
    return !(this.d12_1 == null);
  };
  protoOf(Rope).h1f = function () {
    switch (this.h12_1) {
      case 0:
        return 0.02;
      case 1:
        return 0.1;
      case 2:
        return 0.2;
      default:
        return 9.0;
    }
  };
  protoOf(Rope).x16 = function (sure) {
    if (!sure) {
      var m = 0.0;
      var inductionVariable = 0;
      if (inductionVariable < 36)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0 = m;
          // Inline function 'kotlin.math.abs' call
          var x = this.n11_1[i] - this.r12_1[i];
          var tmp0_0 = Math.abs(x);
          // Inline function 'kotlin.math.abs' call
          var x_0 = this.o11_1[i] - this.s12_1[i];
          var tmp0_1 = Math.abs(x_0);
          // Inline function 'kotlin.math.abs' call
          var x_1 = this.p11_1[i] - this.t12_1[i];
          // Inline function 'kotlin.math.max' call
          var b = Math.abs(x_1);
          // Inline function 'kotlin.math.max' call
          var b_0 = Math.max(tmp0_1, b);
          // Inline function 'kotlin.math.max' call
          var b_1 = Math.max(tmp0_0, b_0);
          m = Math.max(tmp0, b_1);
        }
         while (inductionVariable < 36);
      if (m < 8.0E-4)
        return Unit_instance;
    }
    var tmp0_2 = this.n11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.r12_1;
    var endIndex = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_3 = this.o11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.s12_1;
    var endIndex_0 = tmp0_3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_4 = this.p11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.t12_1;
    var endIndex_1 = tmp0_4.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_4;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 35)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var u = this.n11_1[i_0 + 1 | 0] - this.n11_1[i_0];
        var v = this.o11_1[i_0 + 1 | 0] - this.o11_1[i_0];
        var w = this.p11_1[i_0 + 1 | 0] - this.p11_1[i_0];
        // Inline function 'kotlin.math.sqrt' call
        var x_2 = u * u + v * v + w * w;
        var tmp$ret$21 = Math.sqrt(x_2);
        this.q12_1[i_0] = tmp$ret$21 * 1.06 + 0.012;
      }
       while (inductionVariable_0 < 35);
    this.x1f();
  };
  protoOf(Rope).j1b = function (sure, $super) {
    sure = sure === VOID ? false : sure;
    var tmp;
    if ($super === VOID) {
      this.x16(sure);
      tmp = Unit_instance;
    } else {
      tmp = $super.x16.call(this, sure);
    }
    return tmp;
  };
  protoOf(Rope).x1f = function () {
    this.h12_1 = 0;
    this.g1f();
  };
  protoOf(Rope).g1f = function () {
    this.g12_1 = false;
    this.i12_1 = 0;
    this.j12_1 = 0.0;
  };
  protoOf(Rope).u15 = function () {
    var tmp0 = this.n11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.h11_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.o11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.i11_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.p11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.j11_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    fill_0(this.k11_1, 0.0);
    fill_0(this.l11_1, 0.0);
    fill_0(this.m11_1, 0.0);
    this.x16(true);
  };
  protoOf(Rope).m19 = function (power) {
    this.x1f();
    var inductionVariable = 1;
    if (inductionVariable < 35)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.sin' call
        var x = i * 3.141592653589793 / 35;
        var s = Math.sin(x);
        var _array__4zh2yp = this.l11_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + power * s;
      }
       while (inductionVariable < 35);
  };
  protoOf(Rope).c16 = function (dt) {
    this.a12_1 = this.a12_1 - dt;
    var tmp = this;
    var tmp_0 = this.t11_1;
    var tmp_1 = (this.a12_1 > 0.0 ? 0.9 : this.u11_1) - this.t11_1;
    // Inline function 'kotlin.math.min' call
    var b = dt * 14.0;
    tmp.t11_1 = tmp_0 + tmp_1 * Math.min(1.0, b);
    var tmp_2 = this;
    var tmp_3 = this.b12_1;
    var tmp_4 = this.c12_1 - this.b12_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = dt * 16.0;
    tmp_2.b12_1 = tmp_3 + tmp_4 * Math.min(1.0, b_0);
    var tmp0_safe_receiver = this.d12_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (tmp0_safe_receiver.a1a(dt)) {
        this.d12_1 = null;
        this.s11_1 = false;
      }
    }
  };
  protoOf(Rope).j1e = function () {
    this.d12_1 = null;
    fill_0(this.e12_1, 1.0);
    this.f12_1 = 0.0;
    this.s11_1 = true;
    this.c12_1 = 1.0;
    this.x1f();
  };
  protoOf(Rope).o1f = function () {
    var tmp0 = this.h11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.n12_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.i11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.o12_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.j11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.p12_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
  };
  protoOf(Rope).p1f = function (h) {
    var stiff = this.v11_1 > 0.5 ? 700.0 : 78.0;
    var damp = this.v11_1 > 0.5 ? 40.0 : 9.5;
    var n = 35;
    var tmp0 = this.h11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.k12_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.i11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.l12_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.j11_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.m12_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var inductionVariable = 1;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _array__4zh2yp = this.k11_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + ((this.n11_1[i] - this.h11_1[i]) * stiff + (this.h11_1[i - 1 | 0] + this.h11_1[i + 1 | 0] - 2 * this.h11_1[i] - this.n11_1[i - 1 | 0] - this.n11_1[i + 1 | 0] + 2 * this.n11_1[i]) * 1300.0 - this.k11_1[i] * damp) * h;
        var _array__4zh2yp_0 = this.l11_1;
        _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + ((this.o11_1[i] - this.i11_1[i]) * stiff * 1.5 + (this.i11_1[i - 1 | 0] + this.i11_1[i + 1 | 0] - 2 * this.i11_1[i] - this.o11_1[i - 1 | 0] - this.o11_1[i + 1 | 0] + 2 * this.o11_1[i]) * 1300.0 * 0.5 - this.l11_1[i] * damp * 1.3) * h;
        var _array__4zh2yp_1 = this.m11_1;
        _array__4zh2yp_1[i] = _array__4zh2yp_1[i] + ((this.p11_1[i] - this.j11_1[i]) * stiff + (this.j11_1[i - 1 | 0] + this.j11_1[i + 1 | 0] - 2 * this.j11_1[i] - this.p11_1[i - 1 | 0] - this.p11_1[i + 1 | 0] + 2 * this.p11_1[i]) * 1300.0 - this.m11_1[i] * damp) * h;
      }
       while (inductionVariable < n);
    if (this.q11_1 < 0) {
      var _array__4zh2yp_2 = this.k11_1;
      _array__4zh2yp_2[0] = _array__4zh2yp_2[0] + ((this.n11_1[0] - this.h11_1[0]) * stiff - this.k11_1[0] * damp) * h;
      var _array__4zh2yp_3 = this.l11_1;
      _array__4zh2yp_3[0] = _array__4zh2yp_3[0] + ((this.o11_1[0] - this.i11_1[0]) * stiff * 1.5 - this.l11_1[0] * damp * 1.3) * h;
      var _array__4zh2yp_4 = this.m11_1;
      _array__4zh2yp_4[0] = _array__4zh2yp_4[0] + ((this.p11_1[0] - this.j11_1[0]) * stiff - this.m11_1[0] * damp) * h;
    }
    if (this.r11_1 < 0) {
      var _array__4zh2yp_5 = this.k11_1;
      _array__4zh2yp_5[n] = _array__4zh2yp_5[n] + ((this.n11_1[n] - this.h11_1[n]) * stiff - this.k11_1[n] * damp) * h;
      var _array__4zh2yp_6 = this.l11_1;
      _array__4zh2yp_6[n] = _array__4zh2yp_6[n] + ((this.o11_1[n] - this.i11_1[n]) * stiff * 1.5 - this.l11_1[n] * damp * 1.3) * h;
      var _array__4zh2yp_7 = this.m11_1;
      _array__4zh2yp_7[n] = _array__4zh2yp_7[n] + ((this.p11_1[n] - this.j11_1[n]) * stiff - this.m11_1[n] * damp) * h;
    }
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= n)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var _array__4zh2yp_8 = this.h11_1;
        var _index_0__fvwizt = i_0;
        _array__4zh2yp_8[_index_0__fvwizt] = _array__4zh2yp_8[_index_0__fvwizt] + this.k11_1[i_0] * h;
        var _array__4zh2yp_9 = this.i11_1;
        var _index_0__fvwizt_0 = i_0;
        _array__4zh2yp_9[_index_0__fvwizt_0] = _array__4zh2yp_9[_index_0__fvwizt_0] + this.l11_1[i_0] * h;
        var _array__4zh2yp_10 = this.j11_1;
        var _index_0__fvwizt_1 = i_0;
        _array__4zh2yp_10[_index_0__fvwizt_1] = _array__4zh2yp_10[_index_0__fvwizt_1] + this.m11_1[i_0] * h;
        if (this.i11_1[i_0] < 0.635) {
          this.i11_1[i_0] = 0.635;
        }
      }
       while (!(i_0 === n));
    if (this.q11_1 >= 0) {
      this.h11_1[0] = this.n11_1[0];
      this.i11_1[0] = this.o11_1[0];
      this.j11_1[0] = this.p11_1[0];
    }
    if (this.r11_1 >= 0) {
      this.h11_1[n] = this.n11_1[n];
      this.i11_1[n] = this.o11_1[n];
      this.j11_1[n] = this.p11_1[n];
    }
  };
  protoOf(Rope).q1f = function (back) {
    var n = 35;
    var inductionVariable = 0;
    if (inductionVariable < n)
      $l$loop_0: do {
        var o = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = back ? (n - 1 | 0) - o | 0 : o;
        var u = this.h11_1[i + 1 | 0] - this.h11_1[i];
        var v = this.i11_1[i + 1 | 0] - this.i11_1[i];
        var w = this.j11_1[i + 1 | 0] - this.j11_1[i];
        // Inline function 'kotlin.math.sqrt' call
        var x = u * u + v * v + w * w;
        var d = Math.sqrt(x);
        if (d <= this.q12_1[i])
          continue $l$loop_0;
        var p = i === 0 && this.q11_1 >= 0 ? 0.0 : 1.0;
        var q = i === (n - 1 | 0) && this.r11_1 >= 0 ? 0.0 : 1.0;
        var all = p + q;
        if (all === 0.0)
          continue $l$loop_0;
        var f = (d - this.q12_1[i]) / d / all;
        p = p * f;
        q = q * f;
        var _array__4zh2yp = this.h11_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + u * p;
        var _array__4zh2yp_0 = this.i11_1;
        _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + v * p;
        var _array__4zh2yp_1 = this.j11_1;
        _array__4zh2yp_1[i] = _array__4zh2yp_1[i] + w * p;
        var _array__4zh2yp_2 = this.h11_1;
        var _index_0__fvwizt = i + 1 | 0;
        _array__4zh2yp_2[_index_0__fvwizt] = _array__4zh2yp_2[_index_0__fvwizt] - u * q;
        var _array__4zh2yp_3 = this.i11_1;
        var _index_0__fvwizt_0 = i + 1 | 0;
        _array__4zh2yp_3[_index_0__fvwizt_0] = _array__4zh2yp_3[_index_0__fvwizt_0] - v * q;
        var _array__4zh2yp_4 = this.j11_1;
        var _index_0__fvwizt_1 = i + 1 | 0;
        _array__4zh2yp_4[_index_0__fvwizt_1] = _array__4zh2yp_4[_index_0__fvwizt_1] - w * q;
      }
       while (inductionVariable < n);
  };
  protoOf(Rope).r1f = function (h) {
    var inductionVariable = 0;
    if (inductionVariable < 36)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.k11_1[i] = after_0(this, this.k11_1[i], (this.h11_1[i] - this.k12_1[i]) / h);
        this.l11_1[i] = after_0(this, this.l11_1[i], (this.i11_1[i] - this.l12_1[i]) / h);
        this.m11_1[i] = after_0(this, this.m11_1[i], (this.j11_1[i] - this.m12_1[i]) / h);
      }
       while (inductionVariable < 36);
  };
  protoOf(Rope).s1f = function (dt) {
    var m = 0.0;
    var inductionVariable = 0;
    if (inductionVariable < 36)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = m;
        // Inline function 'kotlin.math.abs' call
        var x = this.h11_1[i] - this.n12_1[i];
        var tmp0_0 = Math.abs(x);
        // Inline function 'kotlin.math.abs' call
        var x_0 = this.i11_1[i] - this.o12_1[i];
        var tmp0_1 = Math.abs(x_0);
        // Inline function 'kotlin.math.abs' call
        var x_1 = this.j11_1[i] - this.p12_1[i];
        // Inline function 'kotlin.math.max' call
        var b = Math.abs(x_1);
        // Inline function 'kotlin.math.max' call
        var b_0 = Math.max(tmp0_1, b);
        // Inline function 'kotlin.math.max' call
        var b_1 = Math.max(tmp0_0, b_0);
        m = Math.max(tmp0, b_1);
      }
       while (inductionVariable < 36);
    this.i12_1 = m < 0.0011 ? this.i12_1 + 1 | 0 : 0;
    this.j12_1 = this.j12_1 + dt;
    if (this.i12_1 > 5 || this.j12_1 > 1.8) {
      if (this.i12_1 <= 5) {
        this.h12_1 = this.h12_1 + 1 | 0;
      }
      this.g12_1 = true;
      fill_0(this.k11_1, 0.0);
      fill_0(this.l11_1, 0.0);
      fill_0(this.m11_1, 0.0);
    }
  };
  function Companion_28() {
    this.y1f_1 = 0.85;
    this.z1f_1 = 0.36;
  }
  var Companion_instance_28;
  function Companion_getInstance_28() {
    return Companion_instance_28;
  }
  function Peg(id, color) {
    this.n13_1 = id;
    this.o13_1 = color;
    this.p13_1 = 0.0;
    this.q13_1 = 0.5;
    this.r13_1 = 0.0;
    this.s13_1 = 0.0;
    this.t13_1 = 1.0;
    this.u13_1 = true;
    this.v13_1 = false;
    this.w13_1 = 0.0;
    this.x13_1 = false;
    this.y13_1 = 0.0;
    this.z13_1 = 0.0;
    this.a14_1 = 0.0;
    this.b14_1 = 0.0;
    this.c14_1 = 0.0;
    this.d14_1 = 0.0;
    this.e14_1 = 0.0;
    this.f14_1 = 0.0;
    this.g14_1 = false;
    this.h14_1 = 0.0;
    this.i14_1 = 0.0;
    this.j14_1 = 0.0;
    this.k14_1 = 0.0;
    this.l14_1 = -1.0;
    this.m14_1 = 0.26;
    this.n14_1 = 1.0;
    this.o14_1 = 0.0;
    this.p14_1 = -1.0;
    this.q14_1 = true;
  }
  protoOf(Peg).r1a = function () {
    return this.l14_1 >= 0.0 || this.g14_1 || this.p14_1 >= 0.0 || !this.q14_1;
  };
  protoOf(Peg).v16 = function (px, pz) {
    this.d14_1 = px;
    this.e14_1 = pz;
    this.p13_1 = px;
    this.r13_1 = pz;
    this.q13_1 = 0.5;
    this.l14_1 = -1.0;
    this.f14_1 = 0.0;
    this.g14_1 = false;
    this.p14_1 = -1.0;
    this.q14_1 = true;
    this.t13_1 = 1.0;
    this.u13_1 = true;
  };
  protoOf(Peg).h1e = function () {
    this.g14_1 = true;
    this.l14_1 = -1.0;
    this.h14_1 = this.p13_1;
    this.i14_1 = this.r13_1;
    this.z13_1 = this.z13_1 + 3.0;
    this.q14_1 = false;
  };
  protoOf(Peg).wn = function (px, pz) {
    this.h14_1 = px;
    this.i14_1 = pz;
  };
  protoOf(Peg).a1g = function (px, pz, delay) {
    this.d14_1 = px;
    this.e14_1 = pz;
    this.g14_1 = false;
    this.j14_1 = this.p13_1;
    this.k14_1 = this.r13_1;
    var d = hypot_0(px - this.p13_1, pz - this.r13_1);
    this.m14_1 = coerceAtMost_0(0.13 + 0.035 * d, 0.42);
    var tmp = this;
    // Inline function 'kotlin.math.min' call
    var b = d * 0.32;
    // Inline function 'kotlin.math.max' call
    var b_0 = Math.min(1.4, b) - this.f14_1 * 0.5;
    tmp.n14_1 = Math.max(0.0, b_0);
    this.l14_1 = 0.0;
    this.o14_1 = delay;
    this.q14_1 = false;
  };
  protoOf(Peg).b1b = function (px, pz, delay, $super) {
    delay = delay === VOID ? 0.0 : delay;
    var tmp;
    if ($super === VOID) {
      this.a1g(px, pz, delay);
      tmp = Unit_instance;
    } else {
      tmp = $super.a1g.call(this, px, pz, delay);
    }
    return tmp;
  };
  protoOf(Peg).d1b = function (delay) {
    this.p14_1 = 0.0;
    this.o14_1 = delay;
    this.g14_1 = false;
    this.l14_1 = -1.0;
  };
  protoOf(Peg).g1e = function (v) {
    this.z13_1 = this.z13_1 + v;
  };
  protoOf(Peg).r19 = function (dt) {
    this.z13_1 = this.z13_1 + (-this.y13_1 * 520.0 - this.z13_1 * 17.0) * dt;
    this.y13_1 = coerceIn_0(this.y13_1 + this.z13_1 * dt, -0.4, 0.4);
    var hit = false;
    if (this.p14_1 >= 0.0) {
      if (this.o14_1 > 0.0) {
        this.o14_1 = this.o14_1 - dt;
        return false;
      }
      this.p14_1 = this.p14_1 + dt / 0.42;
      var u = this.p14_1;
      this.q13_1 = 0.5 + this.f14_1 * 0.85 + 2.2 * u * (1.5 - u);
      var tmp = this;
      // Inline function 'kotlin.math.max' call
      var b = 1 - smooth_0((u - 0.35) / 0.65);
      tmp.t13_1 = Math.max(0.0, b);
      this.s13_1 = this.s13_1 + dt * 9.0;
      if (this.p14_1 >= 1.0) {
        this.u13_1 = false;
        this.p14_1 = -1.0;
        this.q14_1 = true;
      }
      return false;
    }
    if (this.g14_1) {
      var tmp_0 = this;
      var tmp_1 = this.f14_1;
      var tmp_2 = 1 - this.f14_1;
      // Inline function 'kotlin.math.min' call
      var b_0 = dt * 18.0;
      tmp_0.f14_1 = tmp_1 + tmp_2 * Math.min(1.0, b_0);
      var k = 1100.0;
      var c = 58.0;
      this.b14_1 = this.b14_1 + ((this.h14_1 - this.p13_1) * k - this.b14_1 * c) * dt;
      this.c14_1 = this.c14_1 + ((this.i14_1 - this.r13_1) * k - this.c14_1 * c) * dt;
      this.p13_1 = this.p13_1 + this.b14_1 * dt;
      this.r13_1 = this.r13_1 + this.c14_1 * dt;
      var tmp_3 = this;
      var tmp_4 = this.a14_1;
      var tmp_5 = coerceIn_0(this.b14_1 * 0.035, -0.4, 0.4) - this.a14_1;
      // Inline function 'kotlin.math.min' call
      var b_1 = dt * 12.0;
      tmp_3.a14_1 = tmp_4 + tmp_5 * Math.min(1.0, b_1);
      this.q13_1 = 0.5 + this.f14_1 * 0.85;
    } else if (this.l14_1 >= 0.0) {
      if (this.o14_1 > 0.0) {
        this.o14_1 = this.o14_1 - dt;
        return false;
      }
      var tmp_6 = this;
      // Inline function 'kotlin.math.min' call
      var b_2 = this.l14_1 + dt / this.m14_1;
      tmp_6.l14_1 = Math.min(1.0, b_2);
      var e = smooth_0(this.l14_1);
      this.p13_1 = mix(this.j14_1, this.d14_1, e);
      this.r13_1 = mix(this.k14_1, this.e14_1, e);
      var tmp_7 = this;
      var tmp_8 = this.f14_1;
      // Inline function 'kotlin.math.min' call
      var b_3 = dt * (4.0 + 16.0 * this.l14_1);
      tmp_7.f14_1 = tmp_8 * (1 - Math.min(1.0, b_3));
      var u_0 = 1 - this.l14_1;
      this.q13_1 = 0.5 + this.f14_1 * 0.85 * (this.l14_1 < 1.0 ? 1.0 : 0.0) + this.n14_1 * 4 * this.l14_1 * u_0;
      if (this.l14_1 >= 1.0) {
        this.l14_1 = -1.0;
        this.f14_1 = 0.0;
        this.q13_1 = 0.5;
        this.q14_1 = true;
        hit = true;
        this.z13_1 = this.z13_1 - 7.0;
      }
      var tmp_9 = this;
      var tmp_10 = this.a14_1;
      // Inline function 'kotlin.math.min' call
      var b_4 = dt * 12.0;
      tmp_9.a14_1 = tmp_10 * (1 - Math.min(1.0, b_4));
      this.b14_1 = 0.0;
      this.c14_1 = 0.0;
    } else {
      var tmp_11 = this;
      var tmp_12 = this.a14_1;
      // Inline function 'kotlin.math.min' call
      var b_5 = dt * 12.0;
      tmp_11.a14_1 = tmp_12 * (1 - Math.min(1.0, b_5));
    }
    return hit;
  };
  function Boat(id, color, big) {
    big = big === VOID ? false : big;
    this.b10_1 = id;
    this.c10_1 = color;
    this.d10_1 = big;
    this.e10_1 = 0.0;
    this.f10_1 = 0.0;
    this.g10_1 = 0.0;
    this.h10_1 = 0.0;
    this.i10_1 = 0.0;
    this.j10_1 = 0.0;
    this.k10_1 = 1.0;
    this.l10_1 = true;
    this.m10_1 = 0.0;
    this.n10_1 = this.b10_1 * 1.9;
    this.o10_1 = 0.0;
    this.p10_1 = 0.0;
    this.q10_1 = 0.0;
    this.r10_1 = -1.0;
    this.s10_1 = 0.0;
    this.t10_1 = 0.0;
    this.u10_1 = 0.0;
    this.v10_1 = 0.0;
    this.w10_1 = -1.0;
    this.x10_1 = 1.0;
    this.y10_1 = 0.0;
    this.z10_1 = ArrayList_init_$Create$();
    this.a11_1 = ArrayList_init_$Create$();
    this.b11_1 = false;
    this.c11_1 = 0.0;
    this.d11_1 = 1.0;
    this.e11_1 = 0.0;
  }
  protoOf(Boat).v16 = function (px, pz) {
    this.e10_1 = px;
    this.g10_1 = pz;
    this.w10_1 = -1.0;
  };
  protoOf(Boat).b1g = function (px, pz, seconds, wait, round, bow) {
    this.s10_1 = this.e10_1;
    this.t10_1 = this.g10_1;
    this.u10_1 = px;
    this.v10_1 = pz;
    this.w10_1 = 0.0;
    this.x10_1 = seconds;
    this.y10_1 = wait;
    this.b11_1 = round;
    this.d11_1 = this.k10_1;
    this.c11_1 = bow;
  };
  protoOf(Boat).w16 = function (px, pz, seconds, wait, round, bow, $super) {
    wait = wait === VOID ? 0.0 : wait;
    round = round === VOID ? false : round;
    bow = bow === VOID ? 0.0 : bow;
    var tmp;
    if ($super === VOID) {
      this.b1g(px, pz, seconds, wait, round, bow);
      tmp = Unit_instance;
    } else {
      tmp = $super.b1g.call(this, px, pz, seconds, wait, round, bow);
    }
    return tmp;
  };
  protoOf(Boat).t19 = function () {
    this.p10_1 = this.p10_1 - (this.d10_1 ? 0.9 : 1.8);
    this.m10_1 = 0.5;
  };
  protoOf(Boat).u19 = function (wait, side) {
    this.r10_1 = 0.0;
    this.y10_1 = wait;
    this.w10_1 = -1.0;
    this.e11_1 = side;
  };
  protoOf(Boat).k1e = function (wait, side, $super) {
    side = side === VOID ? 1.0 : side;
    var tmp;
    if ($super === VOID) {
      this.u19(wait, side);
      tmp = Unit_instance;
    } else {
      tmp = $super.u19.call(this, wait, side);
    }
    return tmp;
  };
  protoOf(Boat).s19 = function (dt, cues) {
    this.n10_1 = this.n10_1 + dt;
    var tmp = this;
    // Inline function 'kotlin.math.max' call
    var b = this.m10_1 - dt * 1.8;
    tmp.m10_1 = Math.max(0.0, b);
    this.p10_1 = this.p10_1 + (-this.o10_1 * 90.0 - this.p10_1 * 6.0) * dt;
    this.o10_1 = this.o10_1 + this.p10_1 * dt;
    var tmp_0 = this;
    var tmp_1 = this.o10_1 * 0.5;
    // Inline function 'kotlin.math.sin' call
    var x = this.n10_1 * 1.7;
    tmp_0.f10_1 = tmp_1 + 0.045 * Math.sin(x);
    var tmp_2 = this;
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.n10_1 * 1.3;
    tmp_2.j10_1 = 0.022 * Math.sin(x_0);
    var tmp_3 = this;
    // Inline function 'kotlin.math.sin' call
    var x_1 = this.n10_1 * 1.9 + 1.0;
    tmp_3.i10_1 = 0.016 * Math.sin(x_1) + this.o10_1 * 0.12;
    if (this.r10_1 >= 0.0) {
      if (this.y10_1 > 0.0) {
        this.y10_1 = this.y10_1 - dt;
        if (this.y10_1 <= 0.0) {
          cues.n19(Cue_LEAVE_getInstance(), this.e10_1, 0.3, this.g10_1, this.c10_1, this.d10_1 ? 1.0 : 0.0);
        }
        return Unit_instance;
      }
      this.r10_1 = this.r10_1 + dt;
      this.q10_1 = this.q10_1 + dt * (this.d10_1 ? 9.0 : 28.0);
      var s = this.q10_1 * dt;
      if (this.d10_1) {
        this.e10_1 = this.e10_1 + s;
        if (!(numberToInt(this.r10_1 * 9) === numberToInt((this.r10_1 - dt) * 9))) {
          cues.n19(Cue_PUFF_getInstance(), this.e10_1 - 4.4, 0.1, this.g10_1, 0, 1.0);
        }
      } else {
        var tmp_4 = this;
        var tmp_5 = this.h10_1;
        var tmp_6 = this.e11_1 * dt;
        // Inline function 'kotlin.math.min' call
        var b_0 = this.r10_1 * 1.6;
        tmp_4.h10_1 = tmp_5 + tmp_6 * Math.min(1.3, b_0);
        var tmp_7 = this;
        var tmp_8 = this.e10_1;
        // Inline function 'kotlin.math.sin' call
        var x_2 = this.h10_1;
        tmp_7.e10_1 = tmp_8 + Math.sin(x_2) * s;
        var tmp_9 = this;
        var tmp_10 = this.g10_1;
        // Inline function 'kotlin.math.cos' call
        var x_3 = this.h10_1;
        tmp_9.g10_1 = tmp_10 - Math.cos(x_3) * s;
        if (!(numberToInt(this.r10_1 * 11) === numberToInt((this.r10_1 - dt) * 11))) {
          var tmp_11 = Cue_PUFF_getInstance();
          var tmp_12 = this.e10_1;
          // Inline function 'kotlin.math.sin' call
          var x_4 = this.h10_1;
          var tmp_13 = tmp_12 - Math.sin(x_4) * 1.6;
          var tmp_14 = this.g10_1;
          // Inline function 'kotlin.math.cos' call
          var x_5 = this.h10_1;
          var tmp$ret$8 = Math.cos(x_5);
          cues.n19(tmp_11, tmp_13, 0.1, tmp_14 + tmp$ret$8 * 1.6, 0, 0.6);
        }
      }
      var tmp_15 = this;
      var tmp_16 = this.i10_1;
      // Inline function 'kotlin.math.min' call
      var b_1 = this.q10_1 * 0.1;
      tmp_15.i10_1 = tmp_16 + 0.05 * Math.min(1.0, b_1);
      if (this.r10_1 > 2.4)
        this.l10_1 = false;
    } else if (this.w10_1 >= 0.0) {
      if (this.y10_1 > 0.0) {
        this.y10_1 = this.y10_1 - dt;
      } else {
        var tmp_17 = this;
        // Inline function 'kotlin.math.min' call
        var b_2 = this.w10_1 + dt / this.x10_1;
        tmp_17.w10_1 = Math.min(1.0, b_2);
        var ox = this.e10_1;
        if (this.b11_1) {
          var tmp_18 = this;
          var tmp_19 = this.s10_1;
          var tmp_20 = this.u10_1;
          // Inline function 'kotlin.math.min' call
          var b_3 = this.w10_1 / 0.58;
          var tmp$ret$11 = Math.min(1.0, b_3);
          tmp_18.e10_1 = mix(tmp_19, tmp_20, smooth_0(tmp$ret$11));
          // Inline function 'kotlin.math.max' call
          var b_4 = (this.w10_1 - 0.4) / 0.6;
          var u = 1 - Math.max(0.0, b_4);
          this.g10_1 = mix(this.t10_1, this.v10_1, 1 - u * u);
          this.k10_1 = mix(this.d11_1, 1.0, 1 - u);
        } else {
          var e = 1 - (1 - this.w10_1) * (1 - this.w10_1) * (1 - this.w10_1);
          this.e10_1 = mix(this.s10_1, this.u10_1, e);
          var tmp_21 = this;
          var tmp_22 = mix(this.t10_1, this.v10_1, e);
          var tmp_23 = this.c11_1;
          // Inline function 'kotlin.math.sin' call
          var x_6 = e * 3.141592653589793;
          tmp_21.g10_1 = tmp_22 - tmp_23 * Math.sin(x_6);
        }
        var tmp_24;
        var tmp_25;
        // Inline function 'kotlin.math.abs' call
        var x_7 = this.e10_1 - ox;
        if (Math.abs(x_7) > 1.0E-4) {
          tmp_25 = this.w10_1 < 0.7;
        } else {
          tmp_25 = false;
        }
        if (tmp_25) {
          tmp_24 = !(numberToInt(this.w10_1 * 14) === numberToInt((this.w10_1 - dt / this.x10_1) * 14));
        } else {
          tmp_24 = false;
        }
        if (tmp_24) {
          cues.n19(Cue_PUFF_getInstance(), this.e10_1, 0.1, this.g10_1 + 1.5 * this.k10_1, 0, 0.4);
        }
        if (this.w10_1 >= 1.0)
          this.w10_1 = -1.0;
      }
    }
    var _iterator__ex2g4s = this.z10_1.f();
    while (_iterator__ex2g4s.g()) {
      var c = _iterator__ex2g4s.h();
      if (!c.v14()) {
        var tmp_26 = c;
        var tmp_27 = this.e10_1;
        var tmp_28 = c.i13_1;
        // Inline function 'kotlin.math.cos' call
        var x_8 = this.h10_1;
        var tmp_29 = tmp_28 * Math.cos(x_8);
        var tmp_30 = c.j13_1;
        // Inline function 'kotlin.math.sin' call
        var x_9 = this.h10_1;
        tmp_26.x12_1 = tmp_27 + (tmp_29 - tmp_30 * Math.sin(x_9)) * this.k10_1;
        var tmp_31 = c;
        var tmp_32 = this.g10_1;
        var tmp_33 = c.i13_1;
        // Inline function 'kotlin.math.sin' call
        var x_10 = this.h10_1;
        var tmp_34 = tmp_33 * Math.sin(x_10);
        var tmp_35 = c.j13_1;
        // Inline function 'kotlin.math.cos' call
        var x_11 = this.h10_1;
        tmp_31.z12_1 = tmp_32 + (tmp_34 + tmp_35 * Math.cos(x_11)) * this.k10_1;
        c.y12_1 = this.u12(c.i13_1, c.j13_1);
        c.c13_1 = this.l10_1;
      }
    }
  };
  protoOf(Boat).u12 = function (sx, sz) {
    return this.f10_1 + (this.c1g() + (this.d10_1 ? sz * this.j10_1 - sx * this.i10_1 : sx * this.j10_1 + sz * this.i10_1)) * this.k10_1;
  };
  protoOf(Boat).c1g = function () {
    return this.d10_1 ? 0.755 : 0.5;
  };
  function PATH$ring(t) {
    return t < 1.05 ? 0.36 : t < 1.35 ? mix(0.36, 0.15, smooth_0((t - 1.05) / 0.3)) : t < 2.3 ? 0.15 : t < 2.6 ? mix(0.15, 0.27, smooth_0((t - 2.3) / 0.3)) : 0.27;
  }
  function PATH$high(t) {
    return 1.72 * smooth_0((t - 2.25) / 0.35);
  }
  function PATH$px(t) {
    var tmp = PATH$ring(t);
    // Inline function 'kotlin.math.cos' call
    var x = t * 2 * 3.141592653589793;
    return tmp * Math.cos(x);
  }
  function PATH$pz(t) {
    var tmp = PATH$ring(t);
    // Inline function 'kotlin.math.sin' call
    var x = t * 2 * 3.141592653589793;
    return tmp * Math.sin(x);
  }
  function Companion_29() {
    Companion_instance_29 = this;
    this.t14_1 = 28;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = new Float32Array(87);
    var fine = 720;
    var all = 3.65;
    var s = new Float32Array(fine + 1 | 0);
    var inductionVariable = 1;
    if (inductionVariable <= fine)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var u = all * (i - 1 | 0) / fine;
        var v = all * i / fine;
        s[i] = s[i - 1 | 0] + hypot_0(PATH$px(v) - PATH$px(u), PATH$pz(v) - PATH$pz(u));
      }
       while (!(i === fine));
    var j = 1;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 28)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d = s[fine] * i_0 / 28;
        while (j < fine && s[j] < d) {
          j = j + 1 | 0;
        }
        var tmp_0 = j - 1 | 0;
        var tmp_1 = d - s[j - 1 | 0];
        // Inline function 'kotlin.math.max' call
        var b = s[j] - s[j - 1 | 0];
        var t = all * (tmp_0 + tmp_1 / Math.max(1.0E-6, b)) / fine;
        this_0[imul(3, i_0)] = PATH$px(t);
        this_0[imul(3, i_0) + 1 | 0] = PATH$high(t);
        this_0[imul(3, i_0) + 2 | 0] = PATH$pz(t);
      }
       while (inductionVariable_0 <= 28);
    tmp.u14_1 = this_0;
  }
  var Companion_instance_29;
  function Companion_getInstance_29() {
    if (Companion_instance_29 == null)
      new Companion_29();
    return Companion_instance_29;
  }
  function Coil(color) {
    Companion_getInstance_29();
    this.w12_1 = color;
    this.x12_1 = 0.0;
    this.y12_1 = 0.0;
    this.z12_1 = 0.0;
    this.a13_1 = 0.0;
    this.b13_1 = 1.0;
    this.c13_1 = true;
    this.d13_1 = 0.0;
    this.e13_1 = new Float32Array(6);
    this.f13_1 = -1.0;
    this.g13_1 = 0.4;
    this.h13_1 = null;
    this.i13_1 = 0.0;
    this.j13_1 = 0.0;
    this.k13_1 = 1.0;
    this.l13_1 = 0.0;
  }
  protoOf(Coil).v14 = function () {
    return this.f13_1 >= 0.0;
  };
  protoOf(Coil).i = function () {
    var tmp = this.a13_1;
    var tmp0_safe_receiver = this.h13_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = tmp0_safe_receiver.d10_1 ? tmp0_safe_receiver.k10_1 : 0.84 * tmp0_safe_receiver.k10_1;
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp * (tmp1_elvis_lhs == null ? 1.0 : tmp1_elvis_lhs);
  };
  protoOf(Coil).s14 = function () {
    var tmp = 0.135 * 0.92;
    // Inline function 'kotlin.math.min' call
    var b = this.i() * 1.2;
    return tmp * Math.min(1.0, b);
  };
  protoOf(Coil).v19 = function (f, out) {
    var u = coerceAtMost_0(coerceIn_0(f, 0.0, 1.0) * 28, 28 - 0.001);
    var i = numberToInt(u);
    var g = u - i;
    // Inline function 'kotlin.math.cos' call
    var x = this.d13_1;
    var c = Math.cos(x);
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.d13_1;
    var s = Math.sin(x_0);
    var px = mix(Companion_getInstance_29().u14_1[imul(3, i)], Companion_getInstance_29().u14_1[imul(3, i) + 3 | 0], g) * this.i();
    var pz = mix(Companion_getInstance_29().u14_1[imul(3, i) + 2 | 0], Companion_getInstance_29().u14_1[imul(3, i) + 5 | 0], g) * this.i();
    out[0] = this.x12_1 + px * c - pz * s;
    out[1] = this.y12_1 + this.s14() + mix(Companion_getInstance_29().u14_1[imul(3, i) + 1 | 0], Companion_getInstance_29().u14_1[imul(3, i) + 4 | 0], g) * this.s14();
    out[2] = this.z12_1 + px * s + pz * c;
  };
  protoOf(Coil).o19 = function (px, py, pz, seconds, delay) {
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.e13_1 = new Float32Array([this.x12_1, this.y12_1, this.z12_1, px, py, pz]);
    this.f13_1 = 0.0;
    this.g13_1 = seconds;
    this.l13_1 = delay;
  };
  protoOf(Coil).p19 = function (px, py, pz, seconds, delay, $super) {
    delay = delay === VOID ? 0.0 : delay;
    var tmp;
    if ($super === VOID) {
      this.o19(px, py, pz, seconds, delay);
      tmp = Unit_instance;
    } else {
      tmp = $super.o19.call(this, px, py, pz, seconds, delay);
    }
    return tmp;
  };
  protoOf(Coil).r19 = function (dt) {
    var tmp = this;
    var tmp_0 = this.a13_1;
    var tmp_1 = this.b13_1 - this.a13_1;
    // Inline function 'kotlin.math.min' call
    var b = dt * 13.0;
    tmp.a13_1 = tmp_0 + tmp_1 * Math.min(1.0, b);
    if (this.f13_1 < 0.0)
      return false;
    if (this.l13_1 > 0.0) {
      this.l13_1 = this.l13_1 - dt;
      return false;
    }
    var tmp_2 = this;
    // Inline function 'kotlin.math.min' call
    var b_0 = this.f13_1 + dt / this.g13_1;
    tmp_2.f13_1 = Math.min(1.0, b_0);
    var e = smooth_0(this.f13_1);
    this.x12_1 = mix(this.e13_1[0], this.e13_1[3], e);
    this.z12_1 = mix(this.e13_1[2], this.e13_1[5], e);
    this.y12_1 = mix(this.e13_1[1], this.e13_1[4], e) + 1.6 * 4 * this.f13_1 * (1 - this.f13_1);
    this.d13_1 = this.d13_1 + dt * 8.0 * (1 - this.f13_1);
    if (this.f13_1 >= 1.0) {
      this.f13_1 = -1.0;
      return true;
    }
    return false;
  };
  function smooth_0(t) {
    var u = coerceIn_0(t, 0.0, 1.0);
    return u * u * (3 - 2 * u);
  }
  function Cues() {
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(64);
    while (tmp_0 < 64) {
      tmp_1[tmp_0] = Cue_TAP_getInstance();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.ql_1 = tmp_1;
    this.rl_1 = new Float32Array(64);
    this.sl_1 = new Float32Array(64);
    this.tl_1 = new Float32Array(64);
    this.ul_1 = new Int32Array(64);
    this.vl_1 = new Float32Array(64);
    this.wl_1 = 0;
  }
  protoOf(Cues).n19 = function (k, x, y, z, color, value) {
    if (this.wl_1 < 64) {
      this.ql_1[this.wl_1] = k;
      this.rl_1[this.wl_1] = x;
      this.sl_1[this.wl_1] = y;
      this.tl_1[this.wl_1] = z;
      this.ul_1[this.wl_1] = color;
      this.vl_1[this.wl_1] = value;
      this.wl_1 = this.wl_1 + 1 | 0;
    }
  };
  protoOf(Cues).xl = function (k, x, y, z, color, value, $super) {
    x = x === VOID ? 0.0 : x;
    y = y === VOID ? 0.0 : y;
    z = z === VOID ? 0.0 : z;
    color = color === VOID ? 0 : color;
    value = value === VOID ? 0.0 : value;
    var tmp;
    if ($super === VOID) {
      this.n19(k, x, y, z, color, value);
      tmp = Unit_instance;
    } else {
      tmp = $super.n19.call(this, k, x, y, z, color, value);
    }
    return tmp;
  };
  function mix(a, b, t) {
    return a + (b - a) * t;
  }
  function hypot_0(x, y) {
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = x * x + y * y;
    return Math.sqrt(x_0);
  }
  function Cue_LIFT_getInstance() {
    static_init_9();
    return Cue_LIFT_instance;
  }
  function Cue_HOVER_getInstance() {
    static_init_9();
    return Cue_HOVER_instance;
  }
  function Cue_PUT_getInstance() {
    static_init_9();
    return Cue_PUT_instance;
  }
  function Cue_BACK_getInstance() {
    static_init_9();
    return Cue_BACK_instance;
  }
  function Cue_SWAP_getInstance() {
    static_init_9();
    return Cue_SWAP_instance;
  }
  function Cue_NO_getInstance() {
    static_init_9();
    return Cue_NO_instance;
  }
  function Cue_FREE_getInstance() {
    static_init_9();
    return Cue_FREE_instance;
  }
  function Cue_ABOARD_getInstance() {
    static_init_9();
    return Cue_ABOARD_instance;
  }
  function Cue_FULL_getInstance() {
    static_init_9();
    return Cue_FULL_instance;
  }
  function Cue_LEAVE_getInstance() {
    static_init_9();
    return Cue_LEAVE_instance;
  }
  function Cue_HOOK_getInstance() {
    static_init_9();
    return Cue_HOOK_instance;
  }
  function Cue_THAW_getInstance() {
    static_init_9();
    return Cue_THAW_instance;
  }
  function Cue_ICE_STEP_getInstance() {
    static_init_9();
    return Cue_ICE_STEP_instance;
  }
  function Cue_UNLOCK_getInstance() {
    static_init_9();
    return Cue_UNLOCK_instance;
  }
  function Cue_REVEAL_getInstance() {
    static_init_9();
    return Cue_REVEAL_instance;
  }
  function Cue_CUT_getInstance() {
    static_init_9();
    return Cue_CUT_instance;
  }
  function Cue_UNDO_getInstance() {
    static_init_9();
    return Cue_UNDO_instance;
  }
  function Cue_WIN_getInstance() {
    static_init_9();
    return Cue_WIN_instance;
  }
  function Cue_STUCK_getInstance() {
    static_init_9();
    return Cue_STUCK_instance;
  }
  function Cue_PUFF_getInstance() {
    static_init_9();
    return Cue_PUFF_instance;
  }
  function Cue_TAP_getInstance() {
    static_init_9();
    return Cue_TAP_instance;
  }
  function Cue_TICK_getInstance() {
    static_init_9();
    return Cue_TICK_instance;
  }
  function get_window() {
    _init_properties_Main_kt__xi25uv();
    return window_0;
  }
  var window_0;
  function get_document() {
    _init_properties_Main_kt__xi25uv();
    return document_0;
  }
  var document_0;
  function get_MESHES() {
    _init_properties_Main_kt__xi25uv();
    return MESHES;
  }
  var MESHES;
  function get_soft() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = soft$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('soft', 0, tmp, _get_soft_$ref_aaybzk(), null);
    return tmp0.m1();
  }
  var soft$delegate;
  function thing() {
    _init_properties_Main_kt__xi25uv();
    return {};
  }
  function density() {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_window().devicePixelRatio;
    var tmp0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = get_window().sharp;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = tmp0_elvis_lhs == null ? 2.0 : tmp0_elvis_lhs;
    return Math.min(tmp0, b);
  }
  function Ease() {
    this.d1g_1 = 0;
    this.e1g_1 = 0.0;
  }
  protoOf(Ease).f1g = function (dt, pace) {
    if (get_document().hidden == true || dt > 3) {
      this.d1g_1 = 0;
      this.e1g_1 = 0.0;
      return false;
    }
    this.d1g_1 = this.d1g_1 + 1 | 0;
    this.e1g_1 = this.e1g_1 + dt;
    if (this.d1g_1 < 90 && this.e1g_1 < 3)
      return false;
    var slow = this.e1g_1 / this.d1g_1 - (pace === 30 ? 0.017 : pace === 60 ? 0.006 : 0.0);
    var d = density();
    this.d1g_1 = 0;
    this.e1g_1 = 0.0;
    var tmp;
    if (d > 1 && slow > 0.021) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = d - 0.5;
      tmp = Math.max(1.0, b);
    } else if (d > 0.5 && slow > 0.034) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = d - 0.25;
      tmp = Math.max(0.5, b_0);
    } else {
      return false;
    }
    var to = tmp;
    get_window().sharp = to;
    get_window().dispatchEvent(new Event('resize'));
    return true;
  };
  var Ease_instance;
  function Ease_getInstance() {
    return Ease_instance;
  }
  function api(g) {
    _init_properties_Main_kt__xi25uv();
    var o = thing();
    var s = g.g9_1;
    o.home = api$lambda(g);
    o.play = api$lambda_0(g);
    o.after = api$lambda_1(s);
    o.opened = api$lambda_2(g, s);
    o.locked = api$lambda_3(g);
    o.bundle = api$lambda_4(g);
    o.lockPrice = 100;
    var name = new Wordmark();
    o.name = api$lambda_5(name);
    o.nameTap = api$lambda_6(name);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    o.nameBox = [1186.0, 430.0, 60.0, 80.0, 200.0];
    o.unlock = api$lambda_7(g);
    o.retry = api$lambda_8(g);
    o.tool = api$lambda_9(g);
    o.dismiss = api$lambda_10(g);
    o.buy = api$lambda_11(g);
    o.store = api$lambda_12(g);
    o.coins = api$lambda_13(g);
    o.give = api$lambda_14(g);
    o.double = api$lambda_15(g);
    o.extend = api$lambda_16(g);
    o.buyTime = api$lambda_17(g);
    o.hold = api$lambda_18(g);
    o.timePrice = 80;
    o.videos = api$lambda_19(g);
    o.mend = api$lambda_20(s, g);
    o.area = api$lambda_21(g);
    o.over = api$lambda_22(g);
    o.near = api$lambda_23(g);
    o.total = api$lambda_24(g);
    o.hard = api$lambda_25(g);
    o.dress = api$lambda_26(s, g);
    o.flag = api$lambda_27(s);
    o.setFlag = api$lambda_28(s, g);
    o.read = api$lambda_29(s, g);
    o.stars = api$lambda_30(s);
    o.takeGift = api$lambda_31(s, g);
    o.played = api$lambda_32(s, g);
    return o;
  }
  function Kept(box) {
    this.g1g_1 = box;
  }
  protoOf(Kept).or = function (key) {
    // Inline function 'kotlin.js.unsafeCast' call
    return this.g1g_1.get(key);
  };
  protoOf(Kept).pr = function (key, value) {
    this.g1g_1.set(key, value);
  };
  function main() {
    _init_properties_Main_kt__xi25uv();
    var canvas = get_document().getElementById('stage');
    var gl = canvas.getContext('webgl2', get_soft() ? {alpha: false, antialias: false, depth: true} : {alpha: false, antialias: true, depth: true, powerPreference: 'high-performance'});
    if (gl == null) {
      get_document().body.classList.add('nogl');
      return Unit_instance;
    }
    get_window().PORTAL.ready.then(main$lambda(canvas, gl));
  }
  function load_1(canvas, gl) {
    _init_properties_Main_kt__xi25uv();
    var files = HashMap_init_$Create$();
    var tmp = get_MESHES();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = item.vm_1 + '.bin';
      destination.n(tmp$ret$2);
    }
    var names = plus(tmp, destination);
    var waiting = {_v: names.i() + 1 | 0};
    var sheet = new Image();
    var all = waiting._v;
    sheet.onload = load$lambda(waiting, all, canvas, gl, files, sheet);
    sheet.src = 'glyphs.png';
    var _iterator__ex2g4s_0 = names.f();
    while (_iterator__ex2g4s_0.g()) {
      var n = _iterator__ex2g4s_0.h();
      get_window().fetch(n).then(load$lambda_0).then(load$lambda_1(files, n, waiting, all, canvas, gl, sheet));
    }
  }
  function run(canvas, gl, files, sheet) {
    _init_properties_Main_kt__xi25uv();
    var game = {_v: null};
    var host = new run$host$1();
    var tmp = new Kept(get_window().PORTAL.box);
    var tmp_0 = run$lambda(files);
    game._v = new Game(tmp, tmp_0, run$lambda_0(files), new WebGpu(gl, sheet), host);
    var tmp_1;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_1 = game._v;
    }
    tmp_1.h9_1.cc_1 = false;
    if (get_soft()) {
      var tmp_2;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = game._v;
      }
      tmp_2.h9_1.zd_1 = 512;
      get_window().sharp = 0.5;
    }
    var tmp_3;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_3 = game._v;
    }
    tmp_3.h9_1.w15();
    var tmp_4;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_4 = game._v;
    }
    var tmp_5 = tmp_4.h9_1;
    tmp_5.ve_1 = run$lambda_1;
    var tmp_6;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_6 = game._v;
    }
    get_window().urd = api(tmp_6);
    get_window().shot = run$lambda_2(canvas, game);
    var studio = {_v: null};
    get_window().studio = run$lambda_3(canvas, game, studio);
    get_window().angle = run$lambda_4(game);
    get_window().lens = run$lambda_5(canvas, game);
    get_window().putMesh = run$lambda_6(files);
    run$fit(canvas, game);
    get_window().addEventListener('resize', run$lambda_7(canvas, game));
    var finger = {_v: null};
    canvas.onpointerdown = run$lambda_8(finger, canvas, game);
    canvas.onpointermove = run$lambda_9(finger, game, canvas);
    canvas.onpointerup = run$lambda_10(finger, game, canvas);
    canvas.onpointercancel = run$lambda_11(finger, game);
    var q = new URLSearchParams(location.search);
    // Inline function 'kotlin.js.unsafeCast' call
    var m = q.get('mode');
    if (!(m == null) && get_window().ui == null) {
      var tmp_7;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_7 = game._v;
      }
      var tmp_8 = tmp_7;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = m.toUpperCase();
      var tmp_9 = valueOf_0(tmp$ret$1);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = q.get('level');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toInt(tmp0_safe_receiver);
      var tmp_10 = tmp1_elvis_lhs == null ? 1 : tmp1_elvis_lhs;
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp2_elvis_lhs = q.get('acts');
      tmp_8.rn(tmp_9, tmp_10, tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs);
    } else if (get_window().ui != null)
      get_window().ui.start();
    else {
      var tmp_11;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_11 = game._v;
      }
      tmp_11.in();
    }
    var tmp_12;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_12 = game._v;
    }
    var tmp_13 = tmp_12;
    // Inline function 'kotlin.js.unsafeCast' call
    tmp_13.ia_1 = !(q.get('auto') == null);
    var tmp_14;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_14 = game._v;
    }
    get_window().game = tmp_14;
    get_window().step = run$lambda_12(game);
    var last = {_v: 0.0};
    var beat = new Beat();
    get_window().play = run$lambda_13(game);
    get_window().auto = run$lambda_14(game);
    get_window().brisk = run$lambda_15(game);
    get_window().style = run$lambda_16(game);
    get_window().pull = run$lambda_17(game);
    get_window().drag = run$lambda_18(game);
    get_window().requestAnimationFrame(run$loop$ref(last, beat, game));
  }
  function lay_0(r, p) {
    _init_properties_Main_kt__xi25uv();
    var n = p.length;
    var m = 400;
    var s = new Float64Array(m + 1 | 0);
    var inductionVariable = 1;
    if (inductionVariable <= m)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var q = 0.0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 2)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var v = lay$at(n, p, (n - 1.0) * i / m, k) - lay$at(n, p, (n - 1.0) * (i - 1 | 0) / m, k);
            q = q + v * v;
          }
           while (inductionVariable_0 <= 2);
        var tmp = s[i - 1 | 0];
        // Inline function 'kotlin.math.sqrt' call
        var x = q;
        s[i] = tmp + Math.sqrt(x);
      }
       while (!(i === m));
    var j = 1;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 36)
      do {
        var b = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var w = s[m] * b / 35;
        while (j < m && s[j] < w) {
          j = j + 1 | 0;
        }
        var u = (n - 1.0) * ((j - 1 | 0) + (w - s[j - 1 | 0]) / coerceAtLeast_0(s[j] - s[j - 1 | 0], 1.0E-9)) / m;
        r.h11_1[b] = lay$at(n, p, u, 0);
        r.i11_1[b] = lay$at(n, p, u, 1);
        r.j11_1[b] = lay$at(n, p, u, 2);
      }
       while (inductionVariable_1 < 36);
  }
  function soft$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    return function () {
      try {
        var g = document.createElement('canvas').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
        var l = g.getExtension('WEBGL_lose_context');
        if (l)
          l.loseContext();
        return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
      } catch (e) {
        return false;
      }
    }();
  }
  function _get_soft_$ref_aaybzk() {
    return constructCallableReference(function () {
      return get_soft();
    }, 0, 0, 1);
  }
  function api$m(x) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = x.toUpperCase();
    return valueOf_0(tmp$ret$0);
  }
  function api$gift(x) {
    var tmp;
    if (x == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.coins = x.lr_1;
      var tmp0_safe_receiver = x.mr_1;
      t.tool = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1_1;
      t.count = x.nr_1;
      tmp = t;
    }
    return tmp;
  }
  function api$day(d) {
    var tmp;
    if (d == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.days = d.ls_1;
      t.used = d.ms_1;
      t.ticket = d.ns_1;
      t.prize = api$gift(d.os_1);
      tmp = t;
    }
    return tmp;
  }
  function api$lambda($g) {
    return function (x) {
      var tmp;
      if (x == null) {
        $g.in();
        tmp = Unit_instance;
      } else {
        $g.ye(api$m(x));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function api$lambda_0($g) {
    return function (x, n) {
      $g.pn(api$m(x), n);
      return Unit_instance;
    };
  }
  function api$lambda_1($s) {
    return function (x, n) {
      return $s.tr(api$m(x), n);
    };
  }
  function api$lambda_2($g, $s) {
    return function (x) {
      var k = api$m(x);
      var tmp = 0;
      var tmp0 = $g.ab(k);
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = $s.qr(k);
      var tmp_0 = Math.max(tmp0, b);
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = $s.uo(k, tmp_2 + 1 | 0);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function api$lambda_3($g) {
    return function (x, n) {
      // Inline function 'kotlin.collections.toTypedArray' call
      var this_0 = $g.to(api$m(x), n);
      return copyToArray(this_0);
    };
  }
  function api$lambda_4($g) {
    return function (x, n) {
      return $g.vo(api$m(x), n);
    };
  }
  function api$lambda_5($name) {
    return function (t) {
      return $name.ot(t);
    };
  }
  function api$lambda_6($name) {
    return function (x, y, t) {
      return $name.nt(x, y, t);
    };
  }
  function api$lambda_7($g) {
    return function (x, n, many, film) {
      return $g.wo(api$m(x), n, many, film);
    };
  }
  function api$lambda_8($g) {
    return function () {
      $g.tn();
      return Unit_instance;
    };
  }
  function api$lambda_9($g) {
    return function (t) {
      $g.vk(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_10($g) {
    return function () {
      $g.eo();
      return Unit_instance;
    };
  }
  function api$lambda_11($g) {
    return function (t) {
      return $g.io(valueOf(t));
    };
  }
  function api$lambda_12($g) {
    return function () {
      $g.hj();
      return Unit_instance;
    };
  }
  function api$lambda_13($g) {
    return function (n) {
      $g.so(n);
      return Unit_instance;
    };
  }
  function api$lambda_14($g) {
    return function (t) {
      $g.no(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_15($g) {
    return function () {
      $g.ro();
      return Unit_instance;
    };
  }
  function api$lambda_16($g) {
    return function () {
      $g.oo();
      return Unit_instance;
    };
  }
  function api$lambda_17($g) {
    return function () {
      return $g.qo();
    };
  }
  function api$lambda_18($g) {
    return function (on) {
      $g.en(on);
      return Unit_instance;
    };
  }
  function api$lambda_19($g) {
    return function (on) {
      $g.h9_1.cc_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_20($s, $g) {
    return function (today) {
      var r = api$day($s.ks(today));
      $g.al();
      return r;
    };
  }
  function api$lambda_21($g) {
    return function (l, t, r, b) {
      var d = density();
      $g.h9_1.v15(l * d, t * d, r * d, b * d);
      return Unit_instance;
    };
  }
  function api$lambda_22($g) {
    return function (x, y) {
      var d = density();
      return $g.co(x * d, y * d);
    };
  }
  function api$lambda_23($g) {
    return function (on) {
      $g.h9_1.p15(on);
      return Unit_instance;
    };
  }
  function api$lambda_24($g) {
    return function (x) {
      return $g.ab(api$m(x));
    };
  }
  function api$lambda_25($g) {
    return function (x) {
      var k = api$m(x);
      var tmp = 0;
      var tmp_0 = $g.ab(k);
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = $g.hm(k, tmp_2 + 1 | 0);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function api$lambda_26($s, $g) {
    return function (weave, cast, scenery) {
      $s.yr(weave);
      $s.zr(cast);
      $s.dn(scenery);
      $g.zm();
      return Unit_instance;
    };
  }
  function api$lambda_27($s) {
    return function (k, d) {
      return $s.za(k, d);
    };
  }
  function api$lambda_28($s, $g) {
    return function (k, x) {
      $s.sn(k, false, x);
      $g.zm();
      $g.al();
      return Unit_instance;
    };
  }
  function api$lambda_29($s, $g) {
    return function (today) {
      var t = thing();
      t.coins = $s.km();
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        var tmp$ret$2 = $s.qr(item);
        destination.n(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.open = copyToArray(destination);
      // Inline function 'kotlin.collections.map' call
      var this_1 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.f();
      while (_iterator__ex2g4s_0.g()) {
        var item_0 = _iterator__ex2g4s_0.h();
        var tmp$ret$6 = $s.on(item_0);
        destination_0.n(tmp$ret$6);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.front = copyToArray(destination_0);
      // Inline function 'kotlin.collections.map' call
      var this_2 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_1 = this_2.f();
      while (_iterator__ex2g4s_1.g()) {
        var item_1 = _iterator__ex2g4s_1.h();
        var tmp$ret$10 = $g.nn(item_1);
        destination_1.n(tmp$ret$10);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.next = copyToArray(destination_1);
      // Inline function 'kotlin.collections.map' call
      var this_3 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_2 = this_3.f();
      while (_iterator__ex2g4s_2.g()) {
        var item_2 = _iterator__ex2g4s_2.h();
        var tmp$ret$14 = !($s.mn(item_2, $g.nn(item_2)) == null);
        destination_2.n(tmp$ret$14);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.going = copyToArray(destination_2);
      // Inline function 'kotlin.collections.map' call
      var this_4 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
      var _iterator__ex2g4s_3 = this_4.f();
      while (_iterator__ex2g4s_3.g()) {
        var item_3 = _iterator__ex2g4s_3.h();
        var tmp$ret$18 = $s.ur(item_3);
        destination_3.n(tmp$ret$18);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.sums = copyToArray(destination_3);
      t.last = $s.jn().vm_1;
      t.wins = $s.vr();
      t.weave = $s.an();
      t.cast = $s.bn();
      t.scenery = $s.cn();
      var n = $s.hs(today);
      t.streak = n;
      t.done = $s.gs(today);
      t.tickets = $s.es();
      t.goal = nextMilestone(n);
      t.goalPrize = api$gift(milestone(nextMilestone(n)));
      t.lost = $s.is(today);
      t.giftReady = $s.cs(today);
      t.giftDay = $s.cs(today) ? $s.as() : $s.bs();
      // Inline function 'kotlin.collections.map' call
      var this_5 = get_GIFTS();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
      var _iterator__ex2g4s_4 = this_5.f();
      while (_iterator__ex2g4s_4.g()) {
        var item_4 = _iterator__ex2g4s_4.h();
        var tmp$ret$22 = api$gift(item_4);
        destination_4.n(tmp$ret$22);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.gifts = copyToArray(destination_4);
      return t;
    };
  }
  function api$lambda_30($s) {
    return function (x, n) {
      return $s.sr(api$m(x), n);
    };
  }
  function api$lambda_31($s, $g) {
    return function (today, times) {
      var r = api$gift($s.ds(today, times));
      $g.al();
      return r;
    };
  }
  function api$lambda_32($s, $g) {
    return function (today) {
      var r = api$day($s.js(today));
      var tmp;
      if (r != null) {
        $g.al();
        tmp = Unit_instance;
      }
      return r;
    };
  }
  function main$lambda($canvas, $gl) {
    return function () {
      load_1($canvas, $gl);
      return Unit_instance;
    };
  }
  function load$ready(waiting, all, $canvas, $gl, files, sheet) {
    waiting._v = waiting._v - 1 | 0;
    if (get_window().ui != null) {
      get_window().ui.progress((all - waiting._v | 0) / all);
    }
    if (waiting._v === 0) {
      run($canvas, $gl, files, sheet);
    }
  }
  function load$lambda($waiting, $all, $canvas, $gl, $files, $sheet) {
    return function () {
      load$ready($waiting, $all, $canvas, $gl, $files, $sheet);
      return Unit_instance;
    };
  }
  function load$lambda_0(r) {
    _init_properties_Main_kt__xi25uv();
    return r.arrayBuffer();
  }
  function load$lambda_1($files, $n, $waiting, $all, $canvas, $gl, $sheet) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $n;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.j3(tmp2, value);
      load$ready($waiting, $all, $canvas, $gl, $files, $sheet);
      return Unit_instance;
    };
  }
  function run$loop$ref($last, $beat, $game) {
    return constructCallableReference(function (p0) {
      run$loop($last, $beat, $game, p0);
      return Unit_instance;
    }, 1, 0, 2, 'loop', [$last, $beat, $game]);
  }
  function run$o$work$lambda($done, $job) {
    return function () {
      $done($job());
      return Unit_instance;
    };
  }
  function run$host$1() {
  }
  protoOf(run$host$1).ap = function (h) {
    get_window().hud = h.toString();
    var o = thing();
    o.phase = h.bp_1.q1_1;
    o.mode = h.cp_1.vm_1;
    o.number = h.dp_1;
    o.hard = h.ep_1;
    o.coins = h.fp_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = h.gp_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var t = thing();
      t.id = item.t8_1.q1_1;
      t.n = item.u8_1;
      t.price = item.t8_1.lo_1;
      destination.n(t);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.tools = copyToArray(destination);
    o.done = h.hp_1;
    o.total = h.ip_1;
    o.choosing = h.jp_1;
    o.thinking = h.kp_1;
    var tmp0_safe_receiver = h.pp_1;
    o.offer = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1_1;
    o.time = h.zp_1;
    o.more = h.aq_1;
    o.extended = h.bq_1;
    o.bonus = h.cq_1;
    var tmp1_safe_receiver = h.pp_1;
    o.offerPrice = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.lo_1;
    o.moves = h.lp_1;
    o.three = h.mp_1;
    o.two = h.np_1;
    o.canUndo = h.op_1;
    o.canPeg = h.qp_1;
    o.canHook = h.rp_1;
    o.stars = h.sp_1;
    o.reward = h.tp_1;
    o.doubled = h.up_1;
    o.note = h.vp_1.q1_1;
    o.noteValue = h.wp_1;
    o.noteId = h.xp_1;
    o.coach = h.yp_1;
    if (get_window().ui != null) {
      get_window().ui.hud(o);
    }
  };
  protoOf(run$host$1).cm = function (kind, color, value) {
    if (get_window().ui != null) {
      get_window().ui.cue(kind.q1_1, value);
    }
  };
  protoOf(run$host$1).bm = function (job, done) {
    get_window().setTimeout(run$o$work$lambda(done, job), 0);
  };
  function run$lambda($files) {
    return function (it) {
      return getValue($files, it);
    };
  }
  function run$lambda_0($files) {
    return function (it) {
      return getValue($files, 'mesh/' + it + '.bin');
    };
  }
  function run$lambda_1(it) {
    _init_properties_Main_kt__xi25uv();
    get_window().pace = it;
    return Unit_instance;
  }
  function run$lambda_2($canvas, $game) {
    return function (name, w, h, zoom) {
      $canvas.width = w;
      $canvas.height = h;
      var z = zoom;
      var tmp1_elvis_lhs = z == null ? null : z[2];
      var k = tmp1_elvis_lhs == null ? 1.0 : tmp1_elvis_lhs;
      var tmp3_elvis_lhs = z == null ? null : z[0];
      var x = (tmp3_elvis_lhs == null ? 0.5 : tmp3_elvis_lhs) * w;
      var tmp5_elvis_lhs = z == null ? null : z[1];
      var y = (tmp5_elvis_lhs == null ? 0.5 : tmp5_elvis_lhs) * h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.h9_1.v15((w * 0.02 - x) * k + (w / 2 | 0), (h * 0.09 - y) * k + (h / 2 | 0), (w * 0.98 - x) * k + (w / 2 | 0), (h * 0.86 - y) * k + (h / 2 | 0));
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.h9_1.u15();
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.h9_1.z15(w, h);
      var tmp_2;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = $game._v;
      }
      tmp_2.h9_1.b16(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function invoke$f(v, d) {
    d = d === VOID ? 0.0 : d;
    // Inline function 'kotlin.js.unsafeCast' call
    return v == null ? d : v;
  }
  function run$lambda_3($canvas, $game, $studio) {
    return function (name, w, h, spec, back) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.h9_1.z15(w, h);
      var tmp_0;
      if (back === 0 || $studio._v == null) {
        var ropes = ArrayList_init_$Create$();
        var pegs = ArrayList_init_$Create$();
        var boats = ArrayList_init_$Create$();
        var coils = ArrayList_init_$Create$();
        var things = ArrayList_init_$Create$();
        // Inline function 'kotlin.js.unsafeCast' call
        var indexedObject = spec.items;
        var inductionVariable = 0;
        var last = indexedObject.length;
        while (inductionVariable < last) {
          var t = indexedObject[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (t.rope != null) {
            // Inline function 'kotlin.also' call
            var this_0 = new Rope(ropes.i(), numberToInt(invoke$f(t.c)));
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$3 = t.rope;
            lay_0(this_0, tmp$ret$3);
            this_0.b12_1 = invoke$f(t.r, 1.0);
            this_0.t11_1 = invoke$f(t.glow);
            this_0.v11_1 = invoke$f(t.ice);
            this_0.w11_1 = numberToInt(invoke$f(t.left));
            ropes.n(this_0);
          } else if (t.peg != null) {
            // Inline function 'kotlin.also' call
            var this_1 = new Peg(pegs.i(), numberToInt(invoke$f(t.peg)));
            this_1.p13_1 = invoke$f(t.x);
            this_1.q13_1 = invoke$f(t.y);
            this_1.r13_1 = invoke$f(t.z);
            this_1.s13_1 = invoke$f(t.yaw);
            this_1.t13_1 = invoke$f(t.s, 1.0);
            this_1.a14_1 = invoke$f(t.tilt);
            pegs.n(this_1);
          } else if (t.boat != null) {
            // Inline function 'kotlin.also' call
            var this_2 = new Boat(boats.i(), numberToInt(invoke$f(t.boat)), t.big == true);
            this_2.e10_1 = invoke$f(t.x);
            this_2.f10_1 = invoke$f(t.y);
            this_2.g10_1 = invoke$f(t.z);
            this_2.h10_1 = invoke$f(t.yaw);
            this_2.k10_1 = invoke$f(t.s, 1.0);
            this_2.i10_1 = invoke$f(t.pitch);
            this_2.j10_1 = invoke$f(t.roll);
            boats.n(this_2);
          } else if (t.coil != null) {
            // Inline function 'kotlin.also' call
            var this_3 = new Coil(numberToInt(invoke$f(t.coil)));
            this_3.x12_1 = invoke$f(t.x);
            this_3.y12_1 = invoke$f(t.y);
            this_3.z12_1 = invoke$f(t.z);
            this_3.a13_1 = invoke$f(t.s, 1.0);
            this_3.d13_1 = invoke$f(t.yaw);
            coils.n(this_3);
          } else
            things.n(new Thing(t.mesh, numberToInt(invoke$f(t.c, -1.0)), invoke$f(t.x), invoke$f(t.y), invoke$f(t.z), invoke$f(t.yaw), invoke$f(t.s, 1.0), invoke$f(t.pitch), invoke$f(t.roll)));
        }
        $studio._v = new Studio(ropes, pegs, boats, coils, things);
        tmp_0 = Unit_instance;
      }
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.h9_1.s15(ensureNotNull($studio._v), invoke$f(spec.at[0]), invoke$f(spec.at[1]), invoke$f(spec.at[2]), invoke$f(spec.d, 12.0), invoke$f(spec.tilt, 35.0), back);
      var tmp_2;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = $game._v;
      }
      tmp_2.h9_1.b16(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$lambda_4($game) {
    return function (a) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.h9_1.q15(a);
      return Unit_instance;
    };
  }
  function run$lambda_5($canvas, $game) {
    return function (name, w, h, x, z, d_0, a) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.h9_1.r15(x, z, d_0, a);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.h9_1.z15(w, h);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.h9_1.b16(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$lambda_6($files) {
    return function (n, b) {
      var tmp0 = $files instanceof HashMap ? $files : THROW_CCE();
      var tmp2 = 'mesh/' + n + '.bin';
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.j3(tmp2, value);
      return Unit_instance;
    };
  }
  function run$fit($canvas, game) {
    var d = density();
    var tmp = get_window().innerWidth;
    var w = numberToInt(numberToDouble(isNumber(tmp) ? tmp : THROW_CCE()) * d);
    var tmp_0 = get_window().innerHeight;
    var h = numberToInt(numberToDouble(isNumber(tmp_0) ? tmp_0 : THROW_CCE()) * d);
    $canvas.width = w;
    $canvas.height = h;
    if (get_window().ui == null) {
      var tmp_1;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = game._v;
      }
      tmp_1.h9_1.v15(w * 0.02, h * 0.09, w * 0.98, h * 0.86);
    }
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    tmp_2.h9_1.z15(w, h);
    if (get_window().ui != null) {
      get_window().ui.place();
    }
  }
  function run$lambda_7($canvas, $game) {
    return function () {
      run$fit($canvas, $game);
      return Unit_instance;
    };
  }
  function run$at($canvas, e, act) {
    var tmp = $canvas.width;
    var tmp_0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    var tmp_1 = get_window().innerWidth;
    var d = tmp_0 / numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    var tmp_2 = e.clientX;
    var tmp_3 = numberToDouble(isNumber(tmp_2) ? tmp_2 : THROW_CCE()) * d;
    var tmp_4 = e.clientY;
    act(tmp_3, numberToDouble(isNumber(tmp_4) ? tmp_4 : THROW_CCE()) * d);
  }
  function run$slop($canvas, e) {
    var tmp = e.pointerType == 'mouse' ? 5.0 : 9.0;
    var tmp_0 = $canvas.width;
    var tmp_1 = tmp * numberToDouble(isNumber(tmp_0) ? tmp_0 : THROW_CCE());
    var tmp_2 = get_window().innerWidth;
    return tmp_1 / numberToDouble(isNumber(tmp_2) ? tmp_2 : THROW_CCE());
  }
  function run$lambda$lambda($game) {
    return function (x, y) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.un(x, y);
      return Unit_instance;
    };
  }
  function run$lambda_8($finger, $canvas, $game) {
    return function (e) {
      var tmp;
      if (get_window().PORTAL.held != true && $finger._v == null) {
        if (get_window().ui != null) {
          get_window().ui.wake();
        }
        $finger._v = e.pointerId;
        try {
          $canvas.setPointerCapture(e.pointerId);
        } catch ($p) {
          if ($p instanceof Error) {
            var x = $p;
          } else {
            throw $p;
          }
        }
        run$at($canvas, e, run$lambda$lambda($game));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda$lambda_0($game, $e, $canvas) {
    return function (x, y) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.vn(x, y, run$slop($canvas, $e));
      return Unit_instance;
    };
  }
  function run$lambda_9($finger, $game, $canvas) {
    return function (e) {
      var tmp;
      if ($finger._v != null && $finger._v == e.pointerId) {
        run$at($canvas, e, run$lambda$lambda_0($game, e, $canvas));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda$lambda_1($game) {
    return function (x, y) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.xn(x, y);
      return Unit_instance;
    };
  }
  function run$lambda_10($finger, $game, $canvas) {
    return function (e) {
      var tmp;
      if ($finger._v != null && $finger._v == e.pointerId) {
        $finger._v = null;
        run$at($canvas, e, run$lambda$lambda_1($game));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_11($finger, $game) {
    return function (e) {
      var tmp;
      if ($finger._v != null && $finger._v == e.pointerId) {
        $finger._v = null;
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        tmp_0.bo();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_12($game) {
    return function (n, dt) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp = $game._v;
          }
          tmp.h9_1.b16(dt);
        }
         while (inductionVariable < n);
      return Unit_instance;
    };
  }
  function run$loop(last, beat, game, t) {
    get_window().requestAnimationFrame(run$loop$ref(last, beat, game));
    if (get_window().PORTAL.held == true) {
      last._v = 0.0;
      return Unit_instance;
    }
    if (get_soft()) {
      if (t - last._v < 80)
        return Unit_instance;
    } else if (!beat.er(numberToLong(t * 1000000.0)))
      return Unit_instance;
    var dt = last._v === 0.0 ? 1 / 60.0 : (t - last._v) / 1000;
    last._v = t;
    get_window().beat = beat.pq();
    if (!get_soft() && Ease_instance.f1g(dt, beat.pq())) {
      beat.jr();
    }
    var tmp;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp = game._v;
    }
    tmp.h9_1.b16(dt);
    if (get_window().ui != null) {
      get_window().ui.beat(t);
    }
  }
  function run$lambda_13($game) {
    return function (m, n) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = m.toUpperCase();
      tmp_0.rn(valueOf_0(tmp$ret$0), n);
      return Unit_instance;
    };
  }
  function run$lambda_14($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.ia_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_15($game) {
    return function (t) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.la_1 = t;
      return Unit_instance;
    };
  }
  function run$lambda_16($game) {
    return function (weave, cast, scenery) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.g9_1.yr(weave);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.g9_1.zr(cast);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.g9_1.dn(scenery);
      var tmp_2;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = $game._v;
      }
      tmp_2.zm();
      return Unit_instance;
    };
  }
  function run$lambda_17($game) {
    return function (q, hole) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.la_1 = 0.0;
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.h9_1.kc_1 = q;
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.h9_1.lc_1 = hole;
      return Unit_instance;
    };
  }
  function invoke$at(game, k, h) {
    var tmp;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp = game._v;
    }
    return tmp.h9_1.a16(k.jz(h), 0.5 + 0.3, k.kz(h));
  }
  function run$lambda_18($game) {
    return function (q, hole, frames, seen) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp.h9_1.rb_1;
      var k = tmp_0 instanceof KnotPlay ? tmp_0 : THROW_CCE();
      var a = invoke$at($game, k, k.cg_1.db_1[q]);
      var b = invoke$at($game, k, hole);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.un(a[0], a[1]);
      var inductionVariable = 1;
      var tmp_2;
      if (inductionVariable <= frames) {
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var e = smooth_0(i / frames);
          var tmp_3;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp_3 = $game._v;
          }
          tmp_3.vn(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + 34.0 * e, 5.0);
          var tmp_4;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp_4 = $game._v;
          }
          tmp_4.h9_1.b16(1 / 60.0);
          seen();
        }
         while (!(i === frames));
        tmp_2 = Unit_instance;
      }
      var tmp_5;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_5 = $game._v;
      }
      tmp_5.xn(b[0], b[1] + 34.0);
      return Unit_instance;
    };
  }
  function lay$c($p, n, i, k) {
    return $p[coerceIn(i, 0, n - 1 | 0)][k];
  }
  function lay$at(n, $p, u, k) {
    var i = coerceAtMost(numberToInt(u), n - 2 | 0);
    var t = u - i;
    var a = lay$c($p, n, i - 1 | 0, k);
    var b = lay$c($p, n, i, k);
    var d = lay$c($p, n, i + 1 | 0, k);
    var e = lay$c($p, n, i + 2 | 0, k);
    return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t);
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      window_0 = window;
      document_0 = document;
      // Inline function 'kotlin.collections.map' call
      var this_0 = plus(plus_0(get_THINGS(), 'coin'), get_PROPS());
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        var tmp$ret$2 = 'mesh/' + item + '.bin';
        destination.n(tmp$ret$2);
      }
      MESHES = destination;
      soft$delegate = lazy(soft$delegate$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function Mesh(vao, buffers) {
    this.h1g_1 = vao;
    this.i1g_1 = buffers;
  }
  function compile($this, type, src) {
    var s = $this.j1g_1.createShader(type);
    $this.j1g_1.shaderSource(s, src);
    $this.j1g_1.compileShader(s);
    if (!$this.j1g_1.getShaderParameter(s, $this.j1g_1.COMPILE_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'shader: ' + $this.j1g_1.getShaderInfoLog(s);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return s;
  }
  function slots($this) {
    var inductionVariable = 4;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.j1g_1.enableVertexAttribArray(i);
        $this.j1g_1.vertexAttribDivisor(i, 1);
      }
       while (inductionVariable <= 7);
  }
  function point($this, o) {
    $this.j1g_1.bindBuffer($this.j1g_1.ARRAY_BUFFER, $this.o1g_1);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.j1g_1.vertexAttribPointer(4 + i | 0, 4, $this.j1g_1.FLOAT, false, 64, o + imul(16, i) | 0);
      }
       while (inductionVariable <= 3);
  }
  function switch_0($this, what, on) {
    if (on)
      $this.j1g_1.enable(what);
    else
      $this.j1g_1.disable(what);
  }
  function WebGpu(gl, glyphs) {
    this.j1g_1 = gl;
    this.k1g_1 = glyphs;
    this.l1g_1 = ArrayList_init_$Create$();
    this.m1g_1 = ArrayList_init_$Create$();
    this.n1g_1 = ArrayList_init_$Create$();
    this.o1g_1 = this.j1g_1.createBuffer();
    this.p1g_1 = 0;
    this.q1g_1 = 1.0;
    this.r1g_1 = null;
    this.s1g_1 = null;
    this.t1g_1 = 0;
    this.u1g_1 = this.j1g_1.createTexture();
    this.j1g_1.bindTexture(this.j1g_1.TEXTURE_2D, this.u1g_1);
    this.j1g_1.pixelStorei(this.j1g_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    this.j1g_1.texImage2D(this.j1g_1.TEXTURE_2D, 0, this.j1g_1.RGBA, this.j1g_1.RGBA, this.j1g_1.UNSIGNED_BYTE, this.k1g_1);
    this.j1g_1.pixelStorei(this.j1g_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    this.j1g_1.generateMipmap(this.j1g_1.TEXTURE_2D);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_MIN_FILTER, this.j1g_1.LINEAR_MIPMAP_LINEAR);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_MAG_FILTER, this.j1g_1.LINEAR);
  }
  protoOf(WebGpu).dw = function (vs, fs) {
    var p = this.j1g_1.createProgram();
    this.j1g_1.attachShader(p, compile(this, this.j1g_1.VERTEX_SHADER, vs));
    this.j1g_1.attachShader(p, compile(this, this.j1g_1.FRAGMENT_SHADER, fs));
    this.j1g_1.linkProgram(p);
    if (!this.j1g_1.getProgramParameter(p, this.j1g_1.LINK_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'link: ' + this.j1g_1.getProgramInfoLog(p);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.l1g_1.n(p);
    return this.l1g_1.i() - 1 | 0;
  };
  protoOf(WebGpu).fw = function (program) {
    this.j1g_1.useProgram(this.l1g_1.p(program));
  };
  protoOf(WebGpu).gw = function (program, name) {
    var tmp0_elvis_lhs = this.j1g_1.getUniformLocation(this.l1g_1.p(program), name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var u = tmp;
    this.m1g_1.n(u);
    return this.m1g_1.i() - 1 | 0;
  };
  protoOf(WebGpu).b15 = function (u, m) {
    if (u >= 0) {
      this.j1g_1.uniformMatrix4fv(this.m1g_1.p(u), false, m);
    }
  };
  protoOf(WebGpu).f15 = function (u, x) {
    if (u >= 0) {
      this.j1g_1.uniform1f(this.m1g_1.p(u), x);
    }
  };
  protoOf(WebGpu).c15 = function (u, x, y, z) {
    if (u >= 0) {
      this.j1g_1.uniform3f(this.m1g_1.p(u), x, y, z);
    }
  };
  protoOf(WebGpu).d15 = function (u, x, y, z, w) {
    if (u >= 0) {
      this.j1g_1.uniform4f(this.m1g_1.p(u), x, y, z, w);
    }
  };
  protoOf(WebGpu).e15 = function (u, unit) {
    if (u >= 0) {
      this.j1g_1.uniform1i(this.m1g_1.p(u), unit);
    }
  };
  protoOf(WebGpu).xv = function (data, vertexAt, vertexBytes, indexAt, indexBytes) {
    var v = this.j1g_1.createVertexArray();
    this.j1g_1.bindVertexArray(v);
    var a = this.j1g_1.createBuffer();
    var b = this.j1g_1.createBuffer();
    var d = data;
    this.j1g_1.bindBuffer(this.j1g_1.ARRAY_BUFFER, a);
    this.j1g_1.bufferData(this.j1g_1.ARRAY_BUFFER, d.subarray(vertexAt, vertexAt + vertexBytes | 0), this.j1g_1.STATIC_DRAW);
    this.j1g_1.bindBuffer(this.j1g_1.ELEMENT_ARRAY_BUFFER, b);
    this.j1g_1.bufferData(this.j1g_1.ELEMENT_ARRAY_BUFFER, d.subarray(indexAt, indexAt + indexBytes | 0), this.j1g_1.STATIC_DRAW);
    this.j1g_1.enableVertexAttribArray(0);
    this.j1g_1.vertexAttribPointer(0, 3, this.j1g_1.FLOAT, false, 24, 0);
    this.j1g_1.enableVertexAttribArray(1);
    this.j1g_1.vertexAttribPointer(1, 4, this.j1g_1.BYTE, true, 24, 12);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.j1g_1.enableVertexAttribArray(2 + i | 0);
        this.j1g_1.vertexAttribPointer(2 + i | 0, 4, this.j1g_1.UNSIGNED_BYTE, true, 24, 16 + imul(4, i) | 0);
      }
       while (inductionVariable <= 1);
    slots(this);
    point(this, 0);
    this.j1g_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [a, b];
    this.n1g_1.n(new Mesh(v, tmp$ret$0));
    return this.n1g_1.i() - 1 | 0;
  };
  protoOf(WebGpu).x15 = function () {
    var v = this.j1g_1.createVertexArray();
    this.j1g_1.bindVertexArray(v);
    var a = this.j1g_1.createBuffer();
    this.j1g_1.bindBuffer(this.j1g_1.ARRAY_BUFFER, a);
    var tmp = this.j1g_1.ARRAY_BUFFER;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([-1.0, -1.0, 1.0, -1.0, -1.0, 1.0, 1.0, 1.0]);
    this.j1g_1.bufferData(tmp, tmp$ret$0, this.j1g_1.STATIC_DRAW);
    this.j1g_1.enableVertexAttribArray(0);
    this.j1g_1.vertexAttribPointer(0, 2, this.j1g_1.FLOAT, false, 0, 0);
    slots(this);
    point(this, 0);
    this.j1g_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = [a];
    this.n1g_1.n(new Mesh(v, tmp$ret$1));
    return this.n1g_1.i() - 1 | 0;
  };
  protoOf(WebGpu).zv = function (mesh) {
    var tmp0_elvis_lhs = this.n1g_1.p(mesh);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var m = tmp;
    this.j1g_1.deleteVertexArray(m.h1g_1);
    var indexedObject = m.i1g_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      this.j1g_1.deleteBuffer(b);
    }
    this.n1g_1.e2(mesh, null);
  };
  protoOf(WebGpu).y14 = function (data, floats) {
    this.j1g_1.bindBuffer(this.j1g_1.ARRAY_BUFFER, this.o1g_1);
    if (imul(floats, 4) > this.p1g_1)
      this.p1g_1 = imul(floats, 6);
    this.j1g_1.bufferData(this.j1g_1.ARRAY_BUFFER, this.p1g_1, this.j1g_1.STREAM_DRAW);
    if (floats > 0) {
      this.j1g_1.bufferSubData(this.j1g_1.ARRAY_BUFFER, 0, data, 0, floats);
    }
  };
  protoOf(WebGpu).k15 = function (mesh, indices) {
    this.j1g_1.bindVertexArray(ensureNotNull(this.n1g_1.p(mesh)).h1g_1);
    this.j1g_1.drawElementsInstanced(this.j1g_1.TRIANGLES, indices, this.j1g_1.UNSIGNED_SHORT, 0, 1);
  };
  protoOf(WebGpu).z14 = function (mesh, indices, byteOffset, count) {
    this.j1g_1.bindVertexArray(ensureNotNull(this.n1g_1.p(mesh)).h1g_1);
    point(this, byteOffset);
    this.j1g_1.drawElementsInstanced(this.j1g_1.TRIANGLES, indices, this.j1g_1.UNSIGNED_SHORT, 0, count);
  };
  protoOf(WebGpu).a15 = function (mesh, byteOffset, count) {
    this.j1g_1.bindVertexArray(ensureNotNull(this.n1g_1.p(mesh)).h1g_1);
    point(this, byteOffset);
    this.j1g_1.drawArraysInstanced(this.j1g_1.TRIANGLE_STRIP, 0, 4, count);
  };
  protoOf(WebGpu).y15 = function (size) {
    this.t1g_1 = size;
    this.r1g_1 = this.j1g_1.createTexture();
    this.j1g_1.bindTexture(this.j1g_1.TEXTURE_2D, this.r1g_1);
    this.j1g_1.texStorage2D(this.j1g_1.TEXTURE_2D, 1, this.j1g_1.DEPTH_COMPONENT24, size, size);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_MIN_FILTER, this.j1g_1.LINEAR);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_MAG_FILTER, this.j1g_1.LINEAR);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_WRAP_S, this.j1g_1.CLAMP_TO_EDGE);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_WRAP_T, this.j1g_1.CLAMP_TO_EDGE);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_COMPARE_MODE, this.j1g_1.COMPARE_REF_TO_TEXTURE);
    this.j1g_1.texParameteri(this.j1g_1.TEXTURE_2D, this.j1g_1.TEXTURE_COMPARE_FUNC, this.j1g_1.LEQUAL);
    this.s1g_1 = this.j1g_1.createFramebuffer();
    this.j1g_1.bindFramebuffer(this.j1g_1.FRAMEBUFFER, this.s1g_1);
    this.j1g_1.framebufferTexture2D(this.j1g_1.FRAMEBUFFER, this.j1g_1.DEPTH_ATTACHMENT, this.j1g_1.TEXTURE_2D, this.r1g_1, 0);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [this.j1g_1.NONE];
    this.j1g_1.drawBuffers(tmp$ret$0);
    this.j1g_1.readBuffer(this.j1g_1.NONE);
    this.j1g_1.bindFramebuffer(this.j1g_1.FRAMEBUFFER, null);
  };
  protoOf(WebGpu).g15 = function () {
    this.j1g_1.activeTexture(this.j1g_1.TEXTURE0);
    this.j1g_1.bindTexture(this.j1g_1.TEXTURE_2D, null);
    this.j1g_1.bindFramebuffer(this.j1g_1.FRAMEBUFFER, this.s1g_1);
    this.j1g_1.viewport(0, 0, this.t1g_1, this.t1g_1);
    this.j1g_1.depthMask(true);
    this.j1g_1.clear(this.j1g_1.DEPTH_BUFFER_BIT);
  };
  protoOf(WebGpu).i15 = function (width, height, r, g, b) {
    this.j1g_1.bindFramebuffer(this.j1g_1.FRAMEBUFFER, null);
    this.j1g_1.viewport(0, 0, width, height);
    this.j1g_1.depthMask(true);
    if (this.q1g_1 < 1.0)
      this.j1g_1.clearColor(0.0, 0.0, 0.0, 0.0);
    else
      this.j1g_1.clearColor(r, g, b, 1.0);
    this.j1g_1.clear(16640);
  };
  protoOf(WebGpu).h15 = function (depthTest, depthWrite, blend, cull) {
    switch_0(this, this.j1g_1.DEPTH_TEST, depthTest);
    this.j1g_1.depthMask(depthWrite);
    switch_0(this, this.j1g_1.BLEND, !blend.equals(Blend_NONE_getInstance()));
    this.j1g_1.blendFuncSeparate(blend.equals(Blend_PREMULTIPLIED_getInstance()) ? this.j1g_1.ONE : this.j1g_1.SRC_ALPHA, this.j1g_1.ONE_MINUS_SRC_ALPHA, this.j1g_1.ONE, this.j1g_1.ONE_MINUS_SRC_ALPHA);
    switch_0(this, this.j1g_1.CULL_FACE, !cull.equals(Cull_NONE_getInstance()));
    this.j1g_1.cullFace(cull.equals(Cull_FRONT_getInstance()) ? this.j1g_1.FRONT : this.j1g_1.BACK);
  };
  protoOf(WebGpu).j15 = function () {
    this.j1g_1.activeTexture(this.j1g_1.TEXTURE0);
    this.j1g_1.bindTexture(this.j1g_1.TEXTURE_2D, this.r1g_1);
  };
  protoOf(WebGpu).l15 = function () {
    this.j1g_1.activeTexture(this.j1g_1.TEXTURE0);
    this.j1g_1.bindTexture(this.j1g_1.TEXTURE_2D, this.u1g_1);
  };
  //region block: post-declaration
  protoOf(InternalHashMap).g4 = containsAllEntries;
  protoOf(ValueTimeMark).a9 = compareTo;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  DateNowTimeSource_instance = new DateNowTimeSource();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_8 = new Companion_8();
  Monotonic_instance = new Monotonic();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Clock_instance = new Clock();
  Stars_instance = new Stars();
  Pace_instance = new Pace();
  Companion_instance_12 = new Companion_12();
  Companion_instance_13 = new Companion_13();
  Companion_instance_14 = new Companion_14();
  Companion_instance_15 = new Companion_15();
  Glyphs_instance = new Glyphs();
  Companion_instance_16 = new Companion_16();
  M4_instance = new M4();
  Companion_instance_17 = new Companion_17();
  Companion_instance_18 = new Companion_18();
  Loader_instance = new Loader();
  Companion_instance_19 = new Companion_19();
  Companion_instance_20 = new Companion_20();
  Companion_instance_21 = new Companion_21();
  Companion_instance_24 = new Companion_24();
  Untier_instance = new Untier();
  Companion_instance_25 = new Companion_25();
  Companion_instance_26 = new Companion_26();
  Companion_instance_27 = new Companion_27();
  Companion_instance_28 = new Companion_28();
  Ease_instance = new Ease();
  //endregion
  mainWrapper();
  return _;
}));

//# sourceMappingURL=UntieRopeDock-web.js.map
